'use client';

import { createContext, useContext, useRef, useEffect, useMemo, type ReactNode } from 'react';
import { createPublicClient, type PublicClient, type Transport, type Chain } from 'viem';
import type { ViemConfig } from '../types';
import { registerConnector, clearConnectors } from '../core/connectors';
import { createInjectedConnector } from '../core/injectedConnector';
import { createWalletConnectConnector } from '../core/walletConnectConnector';
import { useReconnect } from '../hooks/wallet/useReconnect';

interface ViemContextValue {
  chains: readonly [Chain, ...Chain[]];
  transports: Record<number, Transport>;
  getPublicClient: (chainId?: number) => PublicClient;
  walletConnectProjectId?: string;
}

const ViemContext = createContext<ViemContextValue | null>(null);

export interface ViemProviderProps {
  children: ReactNode;
  chains: readonly [Chain, ...Chain[]];
  transports: Record<number, Transport>;
  walletConnectProjectId?: string;
}

export function ViemProvider({
  children,
  chains,
  transports,
  walletConnectProjectId,
}: ViemProviderProps) {
  const clientCache = useRef(new Map<number, PublicClient>());

  useEffect(() => {
    registerConnector(createInjectedConnector(chains));
    if (walletConnectProjectId) {
      registerConnector(createWalletConnectConnector(chains, walletConnectProjectId));
    }
    return () => {
      clearConnectors();
    };
  }, [chains, walletConnectProjectId]);

  const getPublicClient = useMemo(() => {
    clientCache.current.clear();

    return (chainId?: number): PublicClient => {
      const id = chainId ?? chains[0].id;
      const cached = clientCache.current.get(id);
      if (cached) return cached;

      const chain = chains.find((c) => c.id === id);
      if (!chain) {
        throw new Error(`Chain ${id} not configured in ViemProvider`);
      }

      const transport = transports[id];
      if (!transport) {
        throw new Error(`Transport for chain ${id} not configured in ViemProvider`);
      }

      const client = createPublicClient({ chain, transport });
      clientCache.current.set(id, client);
      return client;
    };
  }, [chains, transports]);

  const value = useMemo<ViemContextValue>(
    () => ({
      chains,
      transports,
      getPublicClient,
      walletConnectProjectId,
    }),
    [chains, transports, getPublicClient, walletConnectProjectId],
  );

  return (
    <ViemContext.Provider value={value}>
      <Reconnect />
      {children}
    </ViemContext.Provider>
  );
}

function Reconnect() {
  useReconnect();
  return null;
}

export function useViemContext(): ViemContextValue {
  const ctx = useContext(ViemContext);
  if (!ctx) {
    throw new Error('useViemContext must be used within a <ViemProvider>');
  }
  return ctx;
}
