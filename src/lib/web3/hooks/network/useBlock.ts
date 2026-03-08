'use client';

import { useQuery } from '@tanstack/react-query';
import type { Block, Hash } from 'viem';
import { usePublicClient } from '../usePublicClient';

interface UseBlockParams {
  blockNumber?: bigint;
  blockHash?: Hash;
  blockTag?: 'latest' | 'earliest' | 'pending' | 'safe' | 'finalized';
  chainId?: number;
  enabled?: boolean;
}

export function useBlock(params: UseBlockParams = {}) {
  const { blockNumber, blockHash, blockTag = 'latest', chainId, enabled = true } = params;
  const publicClient = usePublicClient(chainId);
  const cId = publicClient.chain?.id;

  return useQuery<Block>({
    queryKey: ['block', cId, blockNumber?.toString(), blockHash, blockTag],
    queryFn: () => {
      if (blockHash) return publicClient.getBlock({ blockHash });
      if (blockNumber !== undefined) return publicClient.getBlock({ blockNumber });
      return publicClient.getBlock({ blockTag });
    },
    enabled,
    staleTime: blockTag === 'latest' ? 4_000 : Infinity,
  });
}
