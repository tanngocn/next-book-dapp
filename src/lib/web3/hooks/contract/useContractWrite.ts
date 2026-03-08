'use client';

import { useCallback, useState } from 'react';
import type {
  Abi,
  Address,
  Hash,
  ContractFunctionName,
  ContractFunctionArgs,
} from 'viem';
import { usePublicClient } from '../usePublicClient';
import { useWalletClient } from '../useWalletClient';
import { parseViemError } from '../../utils/errors';
import type { ParsedError } from '../../types';

interface UseContractWriteParams<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, 'nonpayable' | 'payable'>,
> {
  address: Address;
  abi: TAbi;
  functionName: TFunctionName;
  chainId?: number;
}

interface WriteParams<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, 'nonpayable' | 'payable'>,
> {
  args?: ContractFunctionArgs<TAbi, 'nonpayable' | 'payable', TFunctionName>;
  value?: bigint;
}

export function useContractWrite<
  const TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, 'nonpayable' | 'payable'>,
>(params: UseContractWriteParams<TAbi, TFunctionName>) {
  const { address, abi, functionName, chainId } = params;
  const publicClient = usePublicClient(chainId);
  const walletClient = useWalletClient();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ParsedError | null>(null);
  const [hash, setHash] = useState<Hash | undefined>();

  const write = useCallback(
    async (writeParams?: WriteParams<TAbi, TFunctionName>): Promise<Hash> => {
      if (!walletClient) {
        throw new Error('Wallet not connected');
      }

      setIsLoading(true);
      setError(null);

      try {
        const { request } = await publicClient.simulateContract({
          address,
          abi: abi as Abi,
          functionName: functionName as string,
          args: writeParams?.args as any,
          value: writeParams?.value,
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
    [address, abi, functionName, publicClient, walletClient],
  );

  return { write, isLoading, error, hash };
}
