'use client';

import { useCallback, useState } from 'react';
import type { Abi, Address, Hash } from 'viem';
import { usePublicClient } from '../usePublicClient';
import { useWalletClient } from '../useWalletClient';
import { parseViemError } from '../../utils/errors';
import type { ParsedError } from '../../types';

interface WriteContractParams {
  address: Address;
  abi: Abi;
  functionName: string;
  args?: readonly unknown[];
  value?: bigint;
  chainId?: number;
}

interface UseWriteContractReturn {
  writeContract: (params: WriteContractParams) => Promise<Hash>;
  isLoading: boolean;
  error: ParsedError | null;
  hash: Hash | undefined;
  reset: () => void;
}

export function useWriteContract(): UseWriteContractReturn {
  const publicClient = usePublicClient();
  const walletClient = useWalletClient();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);
  const [hash, setHash] = useState<Hash | undefined>();

  const writeContract = useCallback(
    async (params: WriteContractParams): Promise<Hash> => {
      if (!walletClient) {
        throw new Error('Wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const { request } = await publicClient.simulateContract({
          address: params.address,
          abi: params.abi,
          functionName: params.functionName,
          args: params.args as any,
          value: params.value,
          account: walletClient.account!,
        });

        const txHash = await walletClient.writeContract(request as any);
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
    [publicClient, walletClient],
  );

  const reset = useCallback(() => {
    setError(null);
    setHash(undefined);
  }, []);

  return { writeContract, isLoading, error, hash, reset };
}
