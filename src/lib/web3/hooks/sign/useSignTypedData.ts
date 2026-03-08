'use client';

import { useCallback, useState } from 'react';
import type { Hex, TypedDataDomain, TypedDataParameter } from 'viem';
import { useWalletClient } from '../useWalletClient';
import { parseViemError } from '../../utils/errors';
import type { ParsedError } from '../../types';

interface SignTypedDataParams {
  domain: TypedDataDomain;
  types: Record<string, TypedDataParameter[]>;
  primaryType: string;
  message: Record<string, unknown>;
}

interface UseSignTypedDataReturn {
  signTypedData: (params: SignTypedDataParams) => Promise<Hex>;
  isLoading: boolean;
  error: ParsedError | null;
  signature: Hex | undefined;
}

export function useSignTypedData(): UseSignTypedDataReturn {
  const walletClient = useWalletClient();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);
  const [signature, setSignature] = useState<Hex | undefined>();

  const signTypedData = useCallback(
    async (params: SignTypedDataParams): Promise<Hex> => {
      if (!walletClient) {
        throw new Error('Wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const sig = await walletClient.signTypedData({
          domain: params.domain,
          types: params.types as any,
          primaryType: params.primaryType,
          message: params.message,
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

  return { signTypedData, isLoading, error, signature };
}
