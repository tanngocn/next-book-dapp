'use client';

import { useCallback, useState } from 'react';
import { walletStore } from '../../store/walletStore';
import { getConnector } from '../../core/connectors';

interface UseDisconnectReturn {
  disconnect: () => Promise<void>;
  isLoading: boolean;
}

export function useDisconnect(): UseDisconnectReturn {
  const [isLoading, setIsLoading] = useState(false);

  const disconnect = useCallback(async () => {
    const state = walletStore.getSnapshot();
    if (!state.connectorId) {
      walletStore.resetState();
      return;
    }

    setIsLoading(true);
    try {
      const connector = getConnector(state.connectorId);
      await connector.disconnect();
    } catch {
      walletStore.resetState();
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { disconnect, isLoading };
}
