'use client';

import { useQuery } from '@tanstack/react-query';
import { normalize } from 'viem/ens';
import { mainnet } from 'viem/chains';
import { usePublicClient } from '../usePublicClient';
import { useEnsName } from './useEnsName';
import type { Address } from '../../types';

interface UseEnsAvatarParams {
  address?: Address;
  name?: string;
  enabled?: boolean;
}

export function useEnsAvatar(params: UseEnsAvatarParams = {}) {
  const { data: resolvedName } = useEnsName({ address: params.address });
  const name = params.name ?? resolvedName;
  const publicClient = usePublicClient(mainnet.id);

  return useQuery<string | null>({
    queryKey: ['ensAvatar', name],
    queryFn: async () => {
      if (!name) throw new Error('No ENS name');
      return publicClient.getEnsAvatar({ name: normalize(name) });
    },
    enabled: (params.enabled ?? true) && !!name,
    staleTime: 60_000,
  });
}
