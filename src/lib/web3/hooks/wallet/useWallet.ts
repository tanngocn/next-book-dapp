'use client';

import { useSyncExternalStore } from 'react';
import { walletStore } from '../../store/walletStore';
import type { WalletState } from '../../types';

export function useWallet(): WalletState & { isConnected: boolean; isConnecting: boolean } {
  const state = useSyncExternalStore(
    walletStore.subscribe,
    walletStore.getSnapshot,
    walletStore.getServerSnapshot,
  );

  return {
    ...state,
    isConnected: state.status === 'connected',
    isConnecting: state.status === 'connecting',
  };
}
