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
import { http, type Transport, type Chain } from 'viem';

export const chains = [
  mainnet,
  sepolia,
  polygon,
  polygonAmoy,
  bsc,
  bscTestnet,
  arbitrum,
  optimism,
] as const satisfies readonly [Chain, ...Chain[]];

export const transports: Record<number, Transport> = {
  [mainnet.id]: http(),
  [sepolia.id]: http(),
  [polygon.id]: http(),
  [polygonAmoy.id]: http(),
  [bsc.id]: http(),
  [bscTestnet.id]: http(),
  [arbitrum.id]: http(),
  [optimism.id]: http(),
};

export const walletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? '';
