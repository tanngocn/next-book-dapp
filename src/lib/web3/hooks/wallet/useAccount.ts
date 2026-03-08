'use client';

import { useSyncExternalStore } from 'react';
import { walletStore } from '../../store/walletStore';
import { getConnector, getRegisteredConnectors } from '../../core/connectors';
import type { Connector } from '../../types';

export interface UseAccountReturn {
  address: `0x${string}` | undefined;
  chainId: number | undefined;
  status: 'disconnected' | 'connecting' | 'connected' | 'reconnecting';
  isConnected: boolean;
  isConnecting: boolean;
  isDisconnected: boolean;
  isReconnecting: boolean;
  connector: Connector | undefined;
  connectors: Connector[];
}

export function useAccount(): UseAccountReturn {
  const state = useSyncExternalStore(
    walletStore.subscribe,
    walletStore.getSnapshot,
    walletStore.getServerSnapshot,
  );

  let connector: Connector | undefined;
  if (state.connectorId) {
    try {
      connector = getConnector(state.connectorId);
    } catch {
      // connector not registered yet
    }
  }

  return {
    address: state.address,
    chainId: state.chainId,
    status: state.status,
    isConnected: state.status === 'connected',
    isConnecting: state.status === 'connecting',
    isDisconnected: state.status === 'disconnected',
    isReconnecting: state.status === 'reconnecting' as any,
    connector,
    connectors: getRegisteredConnectors(),
  };
}
