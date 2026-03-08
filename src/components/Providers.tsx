'use client';

import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ViemProvider } from '@/lib/web3';
import { chains, transports, walletConnectProjectId } from '@/config/web3';
import { ModalManager } from '@/components/common/Dialog';
import { Toaster } from '@/components/ui/sonner';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 10_000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ViemProvider
        chains={chains}
        transports={transports}
        walletConnectProjectId={walletConnectProjectId || undefined}
      >
        {children}
        <ModalManager />
        <Toaster richColors position="top-right" />
      </ViemProvider>
    </QueryClientProvider>
  );
}
