'use client';

import { useCallback, useState } from 'react';
import type { Hex } from 'viem';
import { useWalletClient } from '../useWalletClient';
import { parseViemError } from '../../utils/errors';
import type { ParsedError } from '../../types';

interface UseSignMessageReturn {
  signMessage: (message: string) => Promise<Hex>;
  isLoading: boolean;
  error: ParsedError | null;
  signature: Hex | undefined;
}

export function useSignMessage(): UseSignMessageReturn {
  const walletClient = useWalletClient();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);
  const [signature, setSignature] = useState<Hex | undefined>();

  const signMessage = useCallback(
    async (message: string): Promise<Hex> => {
      if (!walletClient) {
        throw new Error('Wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const sig = await walletClient.signMessage({
          message,
          account: walletClient.account!,
        });
        setSignature(sig);
        return sig;
      } catch (err) {
        const parsed = parseViemError(err);
        setError(parsed);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [walletClient],
  );

  return { signMessage, isLoading, error, signature };
}
