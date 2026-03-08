'use client';

import { useSyncExternalStore } from 'react';
import { walletStore } from '../../store/walletStore';
import { useViemContext } from '../../provider/ViemProvider';

export function useChainId(): number {
  const { chains } = useViemContext();
  const state = useSyncExternalStore(
    walletStore.subscribe,
    walletStore.getSnapshot,
    walletStore.getServerSnapshot,
  );
  return state.chainId ?? chains[0].id;
}
