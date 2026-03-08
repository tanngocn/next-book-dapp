import { formatUnits } from 'viem';
import type { Address } from '../types';

export function formatBalance(value: bigint, decimals: number = 18, precision: number = 4): string {
  const formatted = formatUnits(value, decimals);
  const [whole, fraction = ''] = formatted.split('.');
  if (precision === 0) return whole;
  return `${whole}.${fraction.slice(0, precision).padEnd(precision, '0')}`;
}

export function formatUSD(value: number, precision: number = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  }).format(value);
}

export function shortenAddress(address: Address, chars: number = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}
