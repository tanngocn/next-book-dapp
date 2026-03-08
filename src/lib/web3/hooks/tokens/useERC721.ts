'use client';

import { useCallback } from 'react';
import type { Address, Hash } from 'viem';
import { useQuery } from '@tanstack/react-query';
import { usePublicClient } from '../usePublicClient';
import { useWalletClient } from '../useWalletClient';
import { useWallet } from '../wallet/useWallet';
import { erc721Abi } from '../../abis/erc721';
import { parseViemError } from '../../utils/errors';

interface UseERC721Params {
  address: Address;
  chainId?: number;
  tokenId?: bigint;
  owner?: Address;
  operator?: Address;
}

export function useERC721({ address: tokenAddress, chainId, tokenId, owner, operator }: UseERC721Params) {
  const publicClient = usePublicClient(chainId);
  const walletClient = useWalletClient();
  const { address: connectedAddress } = useWallet();
  const balanceOwner = owner ?? connectedAddress;

  const ownerOf = useQuery({
    queryKey: ['erc721', 'ownerOf', tokenAddress, tokenId?.toString(), chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc721Abi,
        functionName: 'ownerOf',
        args: [tokenId!],
      }) as Promise<Address>,
    enabled: tokenId !== undefined,
    staleTime: 10_000,
  });

  const tokenURI = useQuery({
    queryKey: ['erc721', 'tokenURI', tokenAddress, tokenId?.toString(), chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc721Abi,
        functionName: 'tokenURI',
        args: [tokenId!],
      }) as Promise<string>,
    enabled: tokenId !== undefined,
    staleTime: 60_000,
  });

  const balance = useQuery({
    queryKey: ['erc721', 'balanceOf', tokenAddress, balanceOwner, chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc721Abi,
        functionName: 'balanceOf',
        args: [balanceOwner!],
      }) as Promise<bigint>,
    enabled: !!balanceOwner,
    staleTime: 10_000,
  });

  const isApprovedForAll = useQuery({
    queryKey: ['erc721', 'isApprovedForAll', tokenAddress, balanceOwner, operator, chainId],
    queryFn: () =>
      publicClient.readContract({
        address: tokenAddress,
        abi: erc721Abi,
        functionName: 'isApprovedForAll',
        args: [balanceOwner!, operator!],
      }) as Promise<boolean>,
    enabled: !!balanceOwner && !!operator,
    staleTime: 10_000,
  });

  const transferFrom = useCallback(
    async (from: Address, to: Address, id: bigint): Promise<Hash> => {
      if (!walletClient) throw new Error('Wallet not connected');
      try {
        const { request } = await publicClient.simulateContract({
          address: tokenAddress,
          abi: erc721Abi,
          functionName: 'transferFrom',
          args: [from, to, id],
          account: walletClient.account!,
        });
        return walletClient.writeContract(request as any);
      } catch (err) {
        throw parseViemError(err).raw;
      }
    },
    [tokenAddress, publicClient, walletClient],
  );

  const approve = useCallback(
    async (to: Address, id: bigint): Promise<Hash> => {
      if (!walletClient) throw new Error('Wallet not connected');
      try {
        const { request } = await publicClient.simulateContract({
          address: tokenAddress,
          abi: erc721Abi,
          functionName: 'approve',
          args: [to, id],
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
          abi: erc721Abi,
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
    ownerOf,
    tokenURI,
    balance,
    isApprovedForAll,
    transferFrom,
    approve,
    setApprovalForAll,
  };
}
