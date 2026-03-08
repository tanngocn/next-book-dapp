'use client';

import type { Chain } from 'viem';
import { useViemContext } from '../../provider/ViemProvider';

export function useChains(): readonly [Chain, ...Chain[]] {
  const { chains } = useViemContext();
  return chains;
}
