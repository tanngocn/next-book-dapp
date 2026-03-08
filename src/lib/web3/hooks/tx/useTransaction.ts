'use client';

import { useQuery } from '@tanstack/react-query';
import type { Hash, Transaction } from 'viem';
import { usePublicClient } from '../usePublicClient';

interface UseTransactionParams {
  hash?: Hash;
  chainId?: number;
  enabled?: boolean;
}

export function useTransaction(params: UseTransactionParams) {
  const { hash, chainId, enabled = true } = params;
  const publicClient = usePublicClient(chainId);

  return useQuery<Transaction>({
    queryKey: ['transaction', hash, publicClient.chain?.id],
    queryFn: () => publicClient.getTransaction({ hash: hash! }),
    enabled: enabled && !!hash,
    staleTime: Infinity,
  });
}
