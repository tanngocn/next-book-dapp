'use client';

import { useQuery } from '@tanstack/react-query';
import type { Address } from 'viem';
import { usePublicClient } from '../usePublicClient';
import { useWallet } from '../wallet/useWallet';

interface UseTransactionCountParams {
  address?: Address;
  chainId?: number;
  enabled?: boolean;
}

export function useTransactionCount(params: UseTransactionCountParams = {}) {
  const { address: connectedAddress } = useWallet();
  const address = params.address ?? connectedAddress;
  const publicClient = usePublicClient(params.chainId);

  return useQuery<number>({
    queryKey: ['transactionCount', address, publicClient.chain?.id],
    queryFn: () => publicClient.getTransactionCount({ address: address! }),
    enabled: (params.enabled ?? true) && !!address,
    staleTime: 10_000,
  });
}
