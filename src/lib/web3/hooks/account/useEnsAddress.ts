'use client';

import { useQuery } from '@tanstack/react-query';
import { normalize } from 'viem/ens';
import type { Address } from 'viem';
import { usePublicClient } from '../usePublicClient';
import { mainnet } from 'viem/chains';

interface UseEnsAddressParams {
  name?: string;
  chainId?: number;
  enabled?: boolean;
}

export function useEnsAddress(params: UseEnsAddressParams = {}) {
  const { name, enabled = true } = params;
  const publicClient = usePublicClient(params.chainId ?? mainnet.id);

  return useQuery<Address | null>({
    queryKey: ['ensAddress', name],
    queryFn: async () => {
      if (!name) throw new Error('No ENS name');
      return publicClient.getEnsAddress({ name: normalize(name) });
    },
    enabled: enabled && !!name,
    staleTime: 60_000,
  });
}
