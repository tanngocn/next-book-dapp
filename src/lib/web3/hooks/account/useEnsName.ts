'use client';

import { useQuery } from '@tanstack/react-query';
import { type Address } from 'viem';
import { mainnet } from 'viem/chains';
import { usePublicClient } from '../usePublicClient';
import { useWallet } from '../wallet/useWallet';

interface UseEnsNameParams {
  address?: Address;
  enabled?: boolean;
}

export function useEnsName(params: UseEnsNameParams = {}) {
  const { address: connectedAddress } = useWallet();
  const address = params.address ?? connectedAddress;
  const publicClient = usePublicClient(mainnet.id);

  return useQuery<string | null>({
    queryKey: ['ensName', address],
    queryFn: async () => {
      if (!address) throw new Error('No address');
      return publicClient.getEnsName({ address });
    },
    enabled: (params.enabled ?? true) && !!address,
    staleTime: 60_000,
  });
}
