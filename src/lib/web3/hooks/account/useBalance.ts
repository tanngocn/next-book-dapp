'use client';

import { useQuery } from '@tanstack/react-query';
import { formatUnits, type Address } from 'viem';
import { usePublicClient } from '../usePublicClient';
import { useWallet } from '../wallet/useWallet';
import type { UseBalanceResult } from '../../types';

interface UseBalanceParams {
  address?: Address;
  chainId?: number;
  enabled?: boolean;
}

export function useBalance(params: UseBalanceParams = {}) {
  const { address: connectedAddress, chainId: connectedChainId } = useWallet();
  const address = params.address ?? connectedAddress;
  const chainId = params.chainId ?? connectedChainId;
  const publicClient = usePublicClient(chainId);

  return useQuery<UseBalanceResult>({
    queryKey: ['balance', address, chainId],
    queryFn: async () => {
      if (!address) throw new Error('No address');

      const value = await publicClient.getBalance({ address });
      const chain = publicClient.chain;
      const decimals = chain?.nativeCurrency?.decimals ?? 18;
      const symbol = chain?.nativeCurrency?.symbol ?? 'ETH';

      return {
        value,
        decimals,
        symbol,
        formatted: formatUnits(value, decimals),
      };
    },
    enabled: (params.enabled ?? true) && !!address,
    staleTime: 10_000,
  });
}
