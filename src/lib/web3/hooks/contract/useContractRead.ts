'use client';

import { useQuery } from '@tanstack/react-query';
import type {
  Abi,
  Address,
  ContractFunctionName,
  ContractFunctionArgs,
  ContractFunctionReturnType,
} from 'viem';
import { usePublicClient } from '../usePublicClient';

interface UseContractReadParams<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, 'pure' | 'view'>,
> {
  address: Address;
  abi: TAbi;
  functionName: TFunctionName;
  args?: ContractFunctionArgs<TAbi, 'pure' | 'view', TFunctionName>;
  chainId?: number;
  enabled?: boolean;
  staleTime?: number;
}

export function useContractRead<
  const TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, 'pure' | 'view'>,
>(params: UseContractReadParams<TAbi, TFunctionName>) {
  const { address, abi, functionName, args, chainId, enabled = true, staleTime = 10_000 } = params;
  const publicClient = usePublicClient(chainId);

  return useQuery({
    queryKey: ['contractRead', address, functionName, args, chainId] as const,
    queryFn: async () => {
      const result = await publicClient.readContract({
        address,
        abi: abi as Abi,
        functionName: functionName as string,
        args: args as any,
      });
      return result as ContractFunctionReturnType<TAbi, 'pure' | 'view', TFunctionName>;
    },
    enabled: enabled && !!address,
    staleTime,
  });
}
