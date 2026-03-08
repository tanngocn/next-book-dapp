'use client';

import { useMemo } from 'react';
import type { PublicClient } from 'viem';
import { useViemContext } from '../provider/ViemProvider';

export function usePublicClient(chainId?: number): PublicClient {
  const { getPublicClient } = useViemContext();
  return useMemo(() => getPublicClient(chainId), [getPublicClient, chainId]);
}
