'use client';

import { useCallback, useEffect } from 'react';
import { useConnect } from '@/lib/web3/hooks/wallet/useConnect';
import { useAccount } from '@/lib/web3/hooks/wallet/useAccount';
import { useModalStore } from '@/stores/useModalStore';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import type { ConnectorId } from '@/lib/web3/types';

const WALLET_OPTIONS: { id: ConnectorId; name: string; icon: string }[] = [
  { id: 'injected', name: 'MetaMask', icon: '🦊' },
  { id: 'walletconnect', name: 'WalletConnect', icon: '🔗' },
];

export default function AuthorizeDialog() {
  const { connect, isLoading, error, reset } = useConnect();
  const { isConnected } = useAccount();
  const close = useModalStore((s) => s.close);

  const handleConnect = useCallback(
    async (connectorId: ConnectorId) => {
      // For WalletConnect: close our dialog FIRST to avoid z-index/pointer-events
      // conflicts between Radix Dialog and WalletConnect's own modal.
      // Radix Dialog sets pointer-events:none on <body> and traps focus,
      // which blocks WalletConnect's QR modal on all platforms (especially iOS/Android).
      if (connectorId === 'walletconnect') {
        close();
        // Small delay to let Radix cleanup pointer-events on body
        await new Promise((r) => setTimeout(r, 150));
      }

      try {
        await connect({ connector: connectorId });
        close();
      } catch {
        // error is handled by useConnect
      }
    },
    [connect, close],
  );

  // Auto-close when connected (e.g. after WalletConnect flow completes)
  useEffect(() => {
    if (isConnected) close();
  }, [isConnected, close]);

  return (
    <div className="flex flex-col gap-3">
      {WALLET_OPTIONS.map((wallet) => (
        <Button
          key={wallet.id}
          variant="outline"
          className="h-14 justify-start gap-3 text-base"
          disabled={isLoading}
          onClick={() => handleConnect(wallet.id)}
        >
          {isLoading ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <span className="text-xl">{wallet.icon}</span>
          )}
          {wallet.name}
        </Button>
      ))}

      {error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error.shortMessage || error.message}
          <button
            type="button"
            className="ml-2 underline hover:no-underline"
            onClick={reset}
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}
