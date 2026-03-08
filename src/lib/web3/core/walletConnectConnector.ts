import type { Address, Chain, Connector, ConnectorEventMap, EIP1193Provider } from '../types';
import { walletStore } from '../store/walletStore';

type EthereumProviderModule = typeof import('@walletconnect/ethereum-provider');
type EthereumProvider = Awaited<ReturnType<EthereumProviderModule['default']['init']>>;

type WalletConnectModal = import('@walletconnect/modal').WalletConnectModal;

export function createWalletConnectConnector(
  chains: readonly Chain[],
  projectId: string,
): Connector {
  const listeners = new Map<keyof ConnectorEventMap, Set<Function>>();
  let provider: EthereumProvider | undefined;
  let modal: WalletConnectModal | undefined;

  async function getOrCreateModal(): Promise<WalletConnectModal> {
    if (modal) return modal;

    const { WalletConnectModal } = await import('@walletconnect/modal');
    modal = new WalletConnectModal({
      projectId,
      themeMode: 'dark',
      themeVariables: {
        '--wcm-z-index': '200',
      },
    });

    return modal;
  }

  async function getOrCreateProvider(): Promise<EthereumProvider> {
    if (provider) return provider;

    const { default: EthereumProvider } = await import('@walletconnect/ethereum-provider');

    const [firstChain, ...restChains] = chains;
    provider = await EthereumProvider.init({
      projectId,
      optionalChains: [firstChain.id, ...restChains.map((c) => c.id)] as [number, ...number[]],
      showQrModal: false, // We use @walletconnect/modal instead
      metadata: {
        name: typeof document !== 'undefined' ? document.title || 'DApp' : 'DApp',
        description: 'DApp powered by viem-react-base',
        url: typeof window !== 'undefined' ? window.location.origin : '',
        icons: [typeof window !== 'undefined' ? `${window.location.origin}/favicon.ico` : ''],
      },
    });

    provider.on('accountsChanged', (accounts: string[]) => {
      const addrs = accounts as Address[];
      listeners.get('accountsChanged')?.forEach((fn) => fn(addrs));
      if (addrs.length === 0) {
        walletStore.resetState();
      } else {
        walletStore.setState({ address: addrs[0] });
      }
    });

    provider.on('chainChanged', (chainId: string | number) => {
      const id = Number(chainId);
      listeners.get('chainChanged')?.forEach((fn) => fn(id));
      walletStore.setState({ chainId: id });
    });

    provider.on('disconnect', () => {
      listeners.get('disconnect')?.forEach((fn) => fn());
      walletStore.resetState();
      provider = undefined;
    });

    provider.on('session_delete', () => {
      listeners.get('disconnect')?.forEach((fn) => fn());
      walletStore.resetState();
      provider = undefined;
    });

    // Open/close @walletconnect/modal based on provider display_uri events
    provider.on('display_uri', async (uri: string) => {
      const m = await getOrCreateModal();
      await m.openModal({ uri });
    });

    return provider;
  }

  const connector: Connector = {
    id: 'walletconnect',
    name: 'WalletConnect',

    async connect({ chainId } = {}) {
      const p = await getOrCreateProvider();
      const m = await getOrCreateModal();

      try {
        await p.connect({
          optionalChains: chains.map((c) => c.id) as [number, ...number[]],
          ...(chainId ? { chains: [chainId] } : {}),
        });
      } catch (err) {
        // User closed WalletConnect modal — reset provider so it can be re-created
        provider = undefined;
        throw err;
      } finally {
        m.closeModal();
      }

      const accounts = p.accounts as Address[];
      const currentChain = p.chainId;

      walletStore.setState({
        status: 'connected',
        address: accounts[0],
        chainId: currentChain,
        connectorId: 'walletconnect',
      });

      return {
        accounts,
        chainId: currentChain,
        provider: p as unknown as EIP1193Provider,
      };
    },

    async disconnect() {
      if (provider) {
        await provider.disconnect();
        provider = undefined;
      }
      walletStore.resetState();
    },

    async switchChain(chainId: number) {
      const p = await getOrCreateProvider();
      const hexChainId = `0x${chainId.toString(16)}`;

      await p.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: hexChainId }],
      });
    },

    async isAuthorized() {
      try {
        const p = await getOrCreateProvider();
        return p.accounts.length > 0 && p.session !== undefined;
      } catch {
        return false;
      }
    },

    async getProvider() {
      const p = await getOrCreateProvider();
      return p as unknown as EIP1193Provider;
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
