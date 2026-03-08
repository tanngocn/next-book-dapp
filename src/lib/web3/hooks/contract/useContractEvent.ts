'use client';

import { useEffect } from 'react';
import type { Abi, Address, Log } from 'viem';
import { usePublicClient } from '../usePublicClient';

interface UseContractEventParams<TAbi extends Abi | readonly unknown[]> {
  address: Address;
  abi: TAbi;
  eventName: string;
  onLogs: (logs: Log[]) => void;
  chainId?: number;
  enabled?: boolean;
}

export function useContractEvent<const TAbi extends Abi | readonly unknown[]>(
  params: UseContractEventParams<TAbi>,
) {
  const { address, abi, eventName, onLogs, chainId, enabled = true } = params;
  const publicClient = usePublicClient(chainId);

  useEffect(() => {
    if (!enabled || !address) return;

    const unwatch = publicClient.watchContractEvent({
      address,
      abi: abi as Abi,
      eventName,
      onLogs: onLogs as any,
    });

    return () => {
      unwatch();
    };
  }, [address, abi, eventName, onLogs, chainId, enabled, publicClient]);
}
