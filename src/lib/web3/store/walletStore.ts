import type { WalletState, ConnectionStatus, Address, ConnectorId } from '../types';

type Listener = () => void;

const STORAGE_KEY = 'viem-react-base:connector';

const disconnectedState: WalletState = {
  status: 'disconnected',
  address: undefined,
  chainId: undefined,
  connectorId: undefined,
};

let state: WalletState = { ...disconnectedState };
const listeners = new Set<Listener>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function persistConnector(connectorId: ConnectorId | undefined) {
  try {
    if (connectorId) {
      localStorage.setItem(STORAGE_KEY, connectorId);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // localStorage not available (SSR)
  }
}

export function getPersistedConnector(): ConnectorId | undefined {
  try {
    return (localStorage.getItem(STORAGE_KEY) as ConnectorId) ?? undefined;
  } catch {
    return undefined;
  }
}

export const walletStore = {
  getSnapshot(): WalletState {
    return state;
  },

  getServerSnapshot(): WalletState {
    return disconnectedState;
  },

  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  setState(partial: Partial<WalletState>) {
    const next = { ...state, ...partial };
    if (
      next.status !== state.status ||
      next.address !== state.address ||
      next.chainId !== state.chainId ||
      next.connectorId !== state.connectorId
    ) {
      state = next;
      emitChange();
      if (next.status === 'connected' && next.connectorId) {
        persistConnector(next.connectorId);
      }
    }
  },

  resetState() {
    if (state.status !== 'disconnected') {
      state = { ...disconnectedState };
      persistConnector(undefined);
      emitChange();
    }
  },

  getAddress(): Address | undefined {
    return state.address;
  },

  getChainId(): number | undefined {
    return state.chainId;
  },

  getStatus(): ConnectionStatus {
    return state.status;
  },

  isConnected(): boolean {
    return state.status === 'connected';
  },
};
