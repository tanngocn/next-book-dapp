'use client';

import { useCallback, useState } from 'react';
import { getConnector } from '../../core/connectors';
import { walletStore } from '../../store/walletStore';
import { parseViemError } from '../../utils/errors';
import type { ConnectorId, ParsedError } from '../../types';

interface ConnectParams {
  connector: ConnectorId;
  chainId?: number;
}

interface UseConnectReturn {
  connect: (params: ConnectParams) => Promise<void>;
  isLoading: boolean;
  error: ParsedError | null;
  reset: () => void;
}

export function useConnect(): UseConnectReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);

  const connect = useCallback(async ({ connector: connectorId, chainId }: ConnectParams) => {
    setIsLoading(true);
    setError(null);
    walletStore.setState({ status: 'connecting' });

    try {
      const connector = getConnector(connectorId);
      await connector.connect({ chainId });
    } catch (err) {
      walletStore.resetState();
      const parsed = parseViemError(err);
      // Don't surface or re-throw user-rejected errors (user simply cancelled)
      if (parsed.code === 'USER_REJECTED') {
        return;
      }
      setError(parsed);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setError(null);
  }, []);

  return { connect, isLoading, error, reset };
}
