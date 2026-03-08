'use client';

import { useCallback, useState } from 'react';
import { walletStore } from '../../store/walletStore';
import { getConnector } from '../../core/connectors';
import { parseViemError } from '../../utils/errors';
import type { ParsedError } from '../../types';

interface UseSwitchChainReturn {
  switchChain: (chainId: number) => Promise<void>;
  isLoading: boolean;
  error: ParsedError | null;
}

export function useSwitchChain(): UseSwitchChainReturn {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);

  const switchChain = useCallback(async (chainId: number) => {
    const state = walletStore.getSnapshot();
    if (!state.connectorId) {
      throw new Error('No wallet connected');
    }

    setIsLoading(true);
    setError(null);

    try {
      const connector = getConnector(state.connectorId);
      await connector.switchChain(chainId);
      walletStore.setState({ chainId });
    } catch (err) {
      const parsed = parseViemError(err);
      setError(parsed);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { switchChain, isLoading, error };
}
