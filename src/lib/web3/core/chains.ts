import {
  mainnet,
  sepolia,
  polygon,
  polygonAmoy,
  bsc,
  bscTestnet,
  arbitrum,
  optimism,
} from 'viem/chains';
import { http, type Transport } from 'viem';
import type { Chain } from '../types';

export const defaultChains = [
  mainnet,
  sepolia,
  polygon,
  polygonAmoy,
  bsc,
  bscTestnet,
  arbitrum,
  optimism,
] as const;

export const defaultTransports: Record<number, Transport> = {
  [mainnet.id]: http(),
  [sepolia.id]: http(),
  [polygon.id]: http(),
  [polygonAmoy.id]: http(),
  [bsc.id]: http(),
  [bscTestnet.id]: http(),
  [arbitrum.id]: http(),
  [optimism.id]: http(),
};

export function getChainById(chains: readonly Chain[], chainId: number): Chain | undefined {
  return chains.find((c) => c.id === chainId);
}
