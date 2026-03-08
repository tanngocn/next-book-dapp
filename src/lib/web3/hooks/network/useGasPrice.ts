'use client';

import { useQuery } from '@tanstack/react-query';
import { usePublicClient } from '../usePublicClient';

interface UseGasPriceParams {
  chainId?: number;
  enabled?: boolean;
}

export function useGasPrice(params: UseGasPriceParams = {}) {
  const { chainId, enabled = true } = params;
  const publicClient = usePublicClient(chainId);
  const cId = publicClient.chain?.id;

  return useQuery<bigint>({
    queryKey: ['gasPrice', cId],
    queryFn: () => publicClient.getGasPrice(),
    enabled,
    staleTime: 4_000,
  });
}
