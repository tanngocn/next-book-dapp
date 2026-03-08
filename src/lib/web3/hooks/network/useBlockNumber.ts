'use client';

import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { usePublicClient } from '../usePublicClient';

interface UseBlockNumberParams {
  chainId?: number;
  enabled?: boolean;
  watch?: boolean;
}

export function useBlockNumber(params: UseBlockNumberParams = {}) {
  const { chainId, enabled = true, watch = false } = params;
  const publicClient = usePublicClient(chainId);
  const queryClient = useQueryClient();
  const cId = publicClient.chain?.id;

  const query = useQuery<bigint>({
    queryKey: ['blockNumber', cId],
    queryFn: () => publicClient.getBlockNumber(),
    enabled,
    staleTime: 4_000,
  });

  useEffect(() => {
    if (!watch || !enabled) return;
    const unwatch = publicClient.watchBlockNumber({
      onBlockNumber: (blockNumber) => {
        queryClient.setQueryData(['blockNumber', cId], blockNumber);
      },
    });
    return unwatch;
  }, [watch, enabled, publicClient, queryClient, cId]);

  return query;
}
