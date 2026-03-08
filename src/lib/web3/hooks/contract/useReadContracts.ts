'use client';

import { useQuery } from '@tanstack/react-query';
import type { Abi, Address } from 'viem';
import { usePublicClient } from '../usePublicClient';

interface ContractReadCall {
  address: Address;
  abi: Abi;
  functionName: string;
  args?: readonly unknown[];
}

interface UseReadContractsParams {
  contracts: ContractReadCall[];
  chainId?: number;
  enabled?: boolean;
  staleTime?: number;
}

interface MulticallResult {
  result?: unknown;
  error?: Error;
  status: 'success' | 'failure';
}

export function useReadContracts(params: UseReadContractsParams) {
  const { contracts, chainId, enabled = true, staleTime = 10_000 } = params;
  const publicClient = usePublicClient(chainId);

  const queryKey = [
    'readContracts',
    publicClient.chain?.id,
    contracts.map((c) => [c.address, c.functionName, c.args]),
  ];

  return useQuery<MulticallResult[]>({
    queryKey,
    queryFn: async () => {
      const results = await publicClient.multicall({
        contracts: contracts.map((c) => ({
          address: c.address,
          abi: c.abi,
          functionName: c.functionName,
          args: c.args as any,
        })),
      });
      return results as MulticallResult[];
    },
    enabled: enabled && contracts.length > 0,
    staleTime,
  });
}
