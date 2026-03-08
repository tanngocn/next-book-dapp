'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { createWalletClient, custom, type WalletClient } from 'viem';
import { useViemContext } from '../provider/ViemProvider';
import { walletStore } from '../store/walletStore';
import { getConnector } from '../core/connectors';

export function useWalletClient(): WalletClient | undefined {
  const { chains } = useViemContext();
  const state = useSyncExternalStore(
    walletStore.subscribe,
    walletStore.getSnapshot,
    walletStore.getServerSnapshot,
  );

  return useMemo(() => {
    if (state.status !== 'connected' || !state.address || !state.connectorId || !state.chainId) {
      return undefined;
    }

    const chain = chains.find((c) => c.id === state.chainId);
    if (!chain) return undefined;

    const connector = getConnector(state.connectorId);

    let providerPromise: Promise<any> | undefined;

    const client = createWalletClient({
      account: state.address,
      chain,
      transport: custom({
        async request({ method, params }) {
          if (!providerPromise) {
            providerPromise = connector.getProvider();
          }
          const provider = await providerPromise;
          return provider.request({ method, params } as any);
        },
      }),
    });

    return client;
  }, [state.status, state.address, state.connectorId, state.chainId, chains]);
}
