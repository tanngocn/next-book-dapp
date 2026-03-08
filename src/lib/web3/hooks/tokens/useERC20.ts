'use client';

import { useCallback } from 'react';
import { erc20Abi, formatUnits, type Address, type Hash } from 'viem';
import { useQuery } from '@tanstack/react-query';
import { usePublicClient } from '../usePublicClient';
import { useWalletClient } from '../useWalletClient';
import { useWallet } from '../wallet/useWallet';
import { parseViemError } from '../../utils/errors';

interface UseERC20Params {
  address: Address;
  chainId?: number;
  owner?: Address;
  spender?: Address;
}

export function useERC20({ address: tokenAddress, chainId, owner, spender }: UseERC20Params) {
  const publicClient = usePublicClient(chainId);
  const walletClient = useWalletClient();
  const { address: connectedAddress } = useWallet();
  const balanceOwner = owner ?? connectedAddress;

  const symbol = useQuery({
    queryKey: ['erc20', 'symbol', tokenAddress, chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc20Abi,
        functionName: 'symbol',
      }),
    staleTime: Infinity,
  });

  const decimals = useQuery({
    queryKey: ['erc20', 'decimals', tokenAddress, chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc20Abi,
        functionName: 'decimals',
      }),
    staleTime: Infinity,
  });

  const totalSupply = useQuery({
    queryKey: ['erc20', 'totalSupply', tokenAddress, chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc20Abi,
        functionName: 'totalSupply',
      }),
    staleTime: 30_000,
  });

  const balance = useQuery({
    queryKey: ['erc20', 'balanceOf', tokenAddress, balanceOwner, chainId],
    queryFn: async () => {
      if (!balanceOwner) throw new Error('No address');
      const value = await publicClient.readContract({
        address: tokenAddress,
        abi: erc20Abi,
        functionName: 'balanceOf',
        args: [balanceOwner],
      });
      const d = decimals.data ?? 18;
      return {
        value,
        decimals: d,
        formatted: formatUnits(value, d),
      };
    },
    enabled: !!balanceOwner,
    staleTime: 10_000,
  });

  const allowanceQuery = useQuery({
    queryKey: ['erc20', 'allowance', tokenAddress, balanceOwner, spender, chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc20Abi,
        functionName: 'allowance',
        args: [balanceOwner!, spender!],
      }),
    enabled: !!balanceOwner && !!spender,
    staleTime: 10_000,
  });

  const transfer = useCallback(
    async (to: Address, amount: bigint): Promise<Hash> => {
      if (!walletClient) throw new Error('Wallet not connected');
      try {
        const { request } = await publicClient.simulateContract({
          address: tokenAddress,
          abi: erc20Abi,
          functionName: 'transfer',
          args: [to, amount],
          account: walletClient.account!,
        });
        return walletClient.writeContract(request);
      } catch (err) {
        throw parseViemError(err).raw;
      }
    },
    [tokenAddress, publicClient, walletClient],
  );

  const approve = useCallback(
    async (spenderAddr: Address, amount: bigint): Promise<Hash> => {
      if (!walletClient) throw new Error('Wallet not connected');
      try {
        const { request } = await publicClient.simulateContract({
          address: tokenAddress,
          abi: erc20Abi,
          functionName: 'approve',
          args: [spenderAddr, amount],
          account: walletClient.account!,
        });
        return walletClient.writeContract(request);
      } catch (err) {
        throw parseViemError(err).raw;
      }
    },
    [tokenAddress, publicClient, walletClient],
  );

  return {
    symbol,
    decimals,
    totalSupply,
    balance,
    allowance: allowanceQuery,
    transfer,
    approve,
  };
}
