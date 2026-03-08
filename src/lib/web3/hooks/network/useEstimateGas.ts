'use client';

import { useQuery } from '@tanstack/react-query';
import type { Address } from 'viem';
import { usePublicClient } from '../usePublicClient';
import { useWallet } from '../wallet/useWallet';

interface UseEstimateGasParams {
  to?: Address;
  value?: bigint;
  data?: `0x${string}`;
  account?: Address;
  chainId?: number;
  enabled?: boolean;
}

export function useEstimateGas(params: UseEstimateGasParams = {}) {
  const { to, value, data, account, chainId, enabled = true } = params;
  const { address } = useWallet();
  const from = account ?? address;
  const publicClient = usePublicClient(chainId);
  const cId = publicClient.chain?.id;

  return useQuery<bigint>({
    queryKey: ['estimateGas', cId, from, to, value?.toString(), data],
    queryFn: () =>
      publicClient.estimateGas({
        account: from!,
        to,
        value,
        data,
      }),
    enabled: enabled && !!from && !!to,
    staleTime: 10_000,
  });
}
