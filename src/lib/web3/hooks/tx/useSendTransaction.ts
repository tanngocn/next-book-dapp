'use client';

import { useCallback, useState } from 'react';
import type { Address, Hash } from 'viem';
import { useWalletClient } from '../useWalletClient';
import { parseViemError } from '../../utils/errors';
import type { ParsedError } from '../../types';

interface SendTransactionParams {
  to: Address;
  value?: bigint;
  data?: `0x${string}`;
}

interface UseSendTransactionReturn {
  sendTransaction: (params: SendTransactionParams) => Promise<Hash>;
  isLoading: boolean;
  error: ParsedError | null;
  hash: Hash | undefined;
}

export function useSendTransaction(): UseSendTransactionReturn {
  const walletClient = useWalletClient();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);
  const [hash, setHash] = useState<Hash | undefined>();

  const sendTransaction = useCallback(
    async (params: SendTransactionParams): Promise<Hash> => {
      if (!walletClient) {
        throw new Error('Wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const txHash = await walletClient.sendTransaction({
          to: params.to,
          value: params.value,
          data: params.data,
          account: walletClient.account!,
          chain: walletClient.chain,
        });
        setHash(txHash);
        return txHash;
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

  return { sendTransaction, isLoading, error, hash };
}
