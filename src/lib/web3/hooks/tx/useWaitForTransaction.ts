'use client';

import { useQuery } from '@tanstack/react-query';
import type { Hash, TransactionReceipt } from 'viem';
import { usePublicClient } from '../usePublicClient';

interface UseWaitForTransactionParams {
  hash: Hash | undefined;
  chainId?: number;
  confirmations?: number;
  enabled?: boolean;
}

export function useWaitForTransaction(params: UseWaitForTransactionParams) {
  const { hash, chainId, confirmations = 1, enabled = true } = params;
  const publicClient = usePublicClient(chainId);

  return useQuery<TransactionReceipt>({
    queryKey: ['waitForTransaction', hash, confirmations],
    queryFn: async () => {
      if (!hash) throw new Error('No transaction hash');
      return publicClient.waitForTransactionReceipt({ hash, confirmations });
    },
    enabled: enabled && !!hash,
    staleTime: Infinity,
    retry: false,
  });
}
