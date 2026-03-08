'use client';

import { useQuery } from '@tanstack/react-query';
import { usePublicClient } from '../usePublicClient';

interface FeeData {
  gasPrice: bigint;
  maxFeePerGas: bigint | undefined;
  maxPriorityFeePerGas: bigint | undefined;
}

interface UseFeeDataParams {
  chainId?: number;
  enabled?: boolean;
}

export function useFeeData(params: UseFeeDataParams = {}) {
  const { chainId, enabled = true } = params;
  const publicClient = usePublicClient(chainId);
  const cId = publicClient.chain?.id;

  return useQuery<FeeData>({
    queryKey: ['feeData', cId],
    queryFn: async () => {
      const gasPrice = await publicClient.getGasPrice();
      let maxFeePerGas: bigint | undefined;
      let maxPriorityFeePerGas: bigint | undefined;
      try {
        const fees = await publicClient.estimateFeesPerGas();
        maxFeePerGas = fees.maxFeePerGas;
        maxPriorityFeePerGas = fees.maxPriorityFeePerGas;
      } catch {
        // chain may not support EIP-1559
      }
      return { gasPrice, maxFeePerGas, maxPriorityFeePerGas };
    },
    enabled,
    staleTime: 4_000,
  });
}
