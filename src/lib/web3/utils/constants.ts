import type { Address } from '../types';

export const ZERO_ADDRESS: Address = '0x0000000000000000000000000000000000000000';

export const MAX_UINT256 = 2n ** 256n - 1n;

export const BLOCK_EXPLORERS: Record<number, string> = {
  1: 'https://etherscan.io',
  11155111: 'https://sepolia.etherscan.io',
  137: 'https://polygonscan.com',
  80002: 'https://amoy.polygonscan.com',
  56: 'https://bscscan.com',
  42161: 'https://arbiscan.io',
  10: 'https://optimistic.etherscan.io',
};

export function getExplorerUrl(chainId: number): string | undefined {
  return BLOCK_EXPLORERS[chainId];
}

export function getExplorerTxUrl(chainId: number, txHash: string): string | undefined {
  const base = BLOCK_EXPLORERS[chainId];
  return base ? `${base}/tx/${txHash}` : undefined;
}

export function getExplorerAddressUrl(chainId: number, address: string): string | undefined {
  const base = BLOCK_EXPLORERS[chainId];
  return base ? `${base}/address/${address}` : undefined;
}
