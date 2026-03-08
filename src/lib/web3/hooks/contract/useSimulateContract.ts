'use client';

import { useQuery } from '@tanstack/react-query';
import type {
  Abi,
  Address,
  ContractFunctionName,
  ContractFunctionArgs,
} from 'viem';
import { usePublicClient } from '../usePublicClient';
import { useWalletClient } from '../useWalletClient';

interface UseSimulateContractParams<
  TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, 'nonpayable' | 'payable'>,
> {
  address: Address;
  abi: TAbi;
  functionName: TFunctionName;
  args?: ContractFunctionArgs<TAbi, 'nonpayable' | 'payable', TFunctionName>;
  value?: bigint;
  chainId?: number;
  enabled?: boolean;
}

export function useSimulateContract<
  const TAbi extends Abi | readonly unknown[],
  TFunctionName extends ContractFunctionName<TAbi, 'nonpayable' | 'payable'>,
>(params: UseSimulateContractParams<TAbi, TFunctionName>) {
  const { address, abi, functionName, args, value, chainId, enabled = true } = params;
  const publicClient = usePublicClient(chainId);
  const walletClient = useWalletClient();

  return useQuery({
    queryKey: ['simulateContract', address, functionName, args, value?.toString(), chainId],
    queryFn: async () => {
      const result = await publicClient.simulateContract({
        address,
        abi: abi as Abi,
        functionName: functionName as string,
        args: args as any,
        value,
        account: walletClient?.account!,
      });
      return result;
    },
    enabled: enabled && !!address && !!walletClient,
    staleTime: 10_000,
  });
}
