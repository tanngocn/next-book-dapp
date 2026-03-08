import type { Address, Chain, Connector, ConnectorEventMap, EIP1193Provider } from '../types';
import { walletStore } from '../store/walletStore';

declare global {
  interface Window {
    ethereum?: EIP1193Provider & {
      isMetaMask?: boolean;
      providers?: (EIP1193Provider & { isMetaMask?: boolean })[];
    };
  }
}

function getInjectedProvider(): EIP1193Provider {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('No injected wallet found. Install MetaMask or another browser wallet.');
  }

  if (window.ethereum.providers?.length) {
    const metamask = window.ethereum.providers.find((p) => p.isMetaMask);
    return metamask ?? window.ethereum.providers[0];
  }

  return window.ethereum;
}

export function createInjectedConnector(chains: readonly Chain[]): Connector {
  const listeners = new Map<keyof ConnectorEventMap, Set<Function>>();
  let provider: EIP1193Provider | undefined;

  function setupListeners(p: EIP1193Provider) {
    const handleAccountsChanged = (accounts: string[]) => {
      const addrs = accounts as Address[];
      listeners.get('accountsChanged')?.forEach((fn) => fn(addrs));
      if (addrs.length === 0) {
        walletStore.resetState();
      } else {
        walletStore.setState({ address: addrs[0] });
      }
    };

    const handleChainChanged = (chainIdHex: string) => {
      const chainId = Number(chainIdHex);
      listeners.get('chainChanged')?.forEach((fn) => fn(chainId));
      walletStore.setState({ chainId });
    };

    const handleDisconnect = () => {
      listeners.get('disconnect')?.forEach((fn) => fn());
      walletStore.resetState();
    };

    (p as any).on('accountsChanged', handleAccountsChanged);
    (p as any).on('chainChanged', handleChainChanged);
    (p as any).on('disconnect', handleDisconnect);
  }

  const connector: Connector = {
    id: 'injected',
    name: 'Injected',

    async connect({ chainId } = {}) {
      provider = getInjectedProvider();

      const accounts = (await provider.request({
        method: 'eth_requestAccounts',
      })) as Address[];

      const currentChainHex = (await provider.request({
        method: 'eth_chainId',
      })) as string;
      let currentChain = Number(currentChainHex);

      if (chainId && chainId !== currentChain) {
        try {
          await connector.switchChain(chainId);
          currentChain = chainId;
        } catch {
          // Stay on current chain if switch fails
        }
      }

      setupListeners(provider);

      walletStore.setState({
        status: 'connected',
        address: accounts[0],
        chainId: currentChain,
        connectorId: 'injected',
      });

      return { accounts, chainId: currentChain, provider };
    },

    async disconnect() {
      provider = undefined;
      walletStore.resetState();
    },

    async switchChain(chainId: number) {
      const p = provider ?? getInjectedProvider();
      const hexChainId = `0x${chainId.toString(16)}`;

      try {
        await p.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: hexChainId }],
        });
      } catch (err: any) {
        if (err?.code === 4902) {
          const chain = chains.find((c) => c.id === chainId);
          if (!chain) throw new Error(`Chain ${chainId} not configured`);

          await p.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: hexChainId,
                chainName: chain.name,
                nativeCurrency: chain.nativeCurrency,
                rpcUrls: [chain.rpcUrls.default.http[0]],
                blockExplorerUrls: chain.blockExplorers
                  ? [chain.blockExplorers.default.url]
                  : undefined,
              },
            ],
          });
        } else {
          throw err;
        }
      }
    },

    async isAuthorized() {
      try {
        const p = getInjectedProvider();
        const accounts = (await p.request({
          method: 'eth_accounts',
        })) as Address[];
        return accounts.length > 0;
      } catch {
        return false;
      }
    },

    async getProvider() {
      if (!provider) provider = getInjectedProvider();
      return provider;
    },

    on(event, handler) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(handler);
    },

    off(event, handler) {
      listeners.get(event)?.delete(handler);
    },
  };

  return connector;
}
