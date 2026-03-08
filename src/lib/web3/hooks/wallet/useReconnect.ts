'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { walletStore, getPersistedConnector } from '../../store/walletStore';
import { getConnector } from '../../core/connectors';

export function useReconnect() {
  const [isLoading, setIsLoading] = useState(false);
  const attempted = useRef(false);

  const reconnect = useCallback(async () => {
    const connectorId = getPersistedConnector();
    if (!connectorId) return;

    try {
      const connector = getConnector(connectorId);
      const authorized = await connector.isAuthorized();
      if (!authorized) return;

      setIsLoading(true);
      walletStore.setState({ status: 'connecting', connectorId });
      await connector.connect();
    } catch {
      walletStore.resetState();
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (attempted.current) return;
    attempted.current = true;
    reconnect();
  }, [reconnect]);

  return { reconnect, isLoading };
}
