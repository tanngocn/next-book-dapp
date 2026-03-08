'use client';

import { useCallback } from 'react';
import type { Address, Hash, Hex } from 'viem';
import { useQuery } from '@tanstack/react-query';
import { usePublicClient } from '../usePublicClient';
import { useWalletClient } from '../useWalletClient';
import { erc1155Abi } from '../../abis/erc1155';
import { parseViemError } from '../../utils/errors';

interface UseERC1155Params {
  address: Address;
  chainId?: number;
  owner?: Address;
  tokenId?: bigint;
  operator?: Address;
}

export function useERC1155({ address: tokenAddress, chainId, owner, tokenId, operator }: UseERC1155Params) {
  const publicClient = usePublicClient(chainId);
  const walletClient = useWalletClient();

  const balance = useQuery({
    queryKey: ['erc1155', 'balanceOf', tokenAddress, owner, tokenId?.toString(), chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc1155Abi,
        functionName: 'balanceOf',
        args: [owner!, tokenId!],
      }) as Promise<bigint>,
    enabled: !!owner && tokenId !== undefined,
    staleTime: 10_000,
  });

  const uri = useQuery({
    queryKey: ['erc1155', 'uri', tokenAddress, tokenId?.toString(), chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc1155Abi,
        functionName: 'uri',
        args: [tokenId!],
      }) as Promise<string>,
    enabled: tokenId !== undefined,
    staleTime: 60_000,
  });

  const isApprovedForAll = useQuery({
    queryKey: ['erc1155', 'isApprovedForAll', tokenAddress, owner, operator, chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc1155Abi,
        functionName: 'isApprovedForAll',
        args: [owner!, operator!],
      }) as Promise<boolean>,
    enabled: !!owner && !!operator,
    staleTime: 10_000,
  });

  const safeTransferFrom = useCallback(
    async (from: Address, to: Address, id: bigint, amount: bigint, data: Hex = '0x'): Promise<Hash> => {
      if (!walletClient) throw new Error('Wallet not connected');
      try {
        const { request } = await publicClient.simulateContract({
          address: tokenAddress,
          abi: erc1155Abi,
          functionName: 'safeTransferFrom',
          args: [from, to, id, amount, data],
          account: walletClient.account!,
        });
        return walletClient.writeContract(request as any);
      } catch (err) {
        throw parseViemError(err).raw;
      }
    },
    [tokenAddress, publicClient, walletClient],
  );

  const safeBatchTransferFrom = useCallback(
    async (from: Address, to: Address, ids: bigint[], amounts: bigint[], data: Hex = '0x'): Promise<Hash> => {
      if (!walletClient) throw new Error('Wallet not connected');
      try {
        const { request } = await publicClient.simulateContract({
          address: tokenAddress,
          abi: erc1155Abi,
          functionName: 'safeBatchTransferFrom',
          args: [from, to, ids, amounts, data],
          account: walletClient.account!,
        });
        return walletClient.writeContract(request as any);
      } catch (err) {
        throw parseViemError(err).raw;
      }
    },
    [tokenAddress, publicClient, walletClient],
  );

  const setApprovalForAll = useCallback(
    async (op: Address, approved: boolean): Promise<Hash> => {
      if (!walletClient) throw new Error('Wallet not connected');
      try {
        const { request } = await publicClient.simulateContract({
          address: tokenAddress,
          abi: erc1155Abi,
          functionName: 'setApprovalForAll',
          args: [op, approved],
          account: walletClient.account!,
        });
        return walletClient.writeContract(request as any);
      } catch (err) {
        throw parseViemError(err).raw;
      }
    },
    [tokenAddress, publicClient, walletClient],
  );

  return {
    balance,
    uri,
    isApprovedForAll,
    safeTransferFrom,
    safeBatchTransferFrom,
    setApprovalForAll,
  };
}
