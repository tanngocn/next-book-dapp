import type {
  Address,
  Chain,
  Hash,
  Hex,
  PublicClient,
  Transport,
  WalletClient,
  EIP1193Provider,
  Abi,
  ContractFunctionName,
  ContractFunctionArgs,
  ContractFunctionReturnType,
} from 'viem';

export type {
  Address,
  Chain,
  Hash,
  Hex,
  PublicClient,
  Transport,
  WalletClient,
  EIP1193Provider,
  Abi,
  ContractFunctionName,
  ContractFunctionArgs,
  ContractFunctionReturnType,
};

export type ConnectorId = 'injected' | 'walletconnect';

export interface ConnectorEventMap {
  accountsChanged: (accounts: Address[]) => void;
  chainChanged: (chainId: number) => void;
  disconnect: () => void;
}

export interface Connector {
  readonly id: ConnectorId;
  readonly name: string;
  connect(params?: { chainId?: number }): Promise<{ accounts: Address[]; chainId: number; provider: EIP1193Provider }>;
  disconnect(): Promise<void>;
  switchChain(chainId: number): Promise<void>;
  isAuthorized(): Promise<boolean>;
  getProvider(): Promise<EIP1193Provider>;
  on<E extends keyof ConnectorEventMap>(event: E, handler: ConnectorEventMap[E]): void;
  off<E extends keyof ConnectorEventMap>(event: E, handler: ConnectorEventMap[E]): void;
}

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';

export interface WalletState {
  status: ConnectionStatus;
  address: Address | undefined;
  chainId: number | undefined;
  connectorId: ConnectorId | undefined;
}

export interface ViemConfig {
  chains: readonly [Chain, ...Chain[]];
  transports: Record<number, Transport>;
  walletConnectProjectId?: string;
}

export interface UseBalanceResult {
  value: bigint;
  decimals: number;
  symbol: string;
  formatted: string;
}

export interface UseERC20Result {
  balanceOf: (owner?: Address) => { data: { value: bigint; formatted: string; decimals: number } | undefined; isLoading: boolean; refetch: () => void };
  transfer: (to: Address, amount: bigint) => Promise<Hash>;
  approve: (spender: Address, amount: bigint) => Promise<Hash>;
  allowance: (owner: Address, spender: Address) => { data: bigint | undefined; isLoading: boolean; refetch: () => void };
  symbol: { data: string | undefined; isLoading: boolean };
  decimals: { data: number | undefined; isLoading: boolean };
  totalSupply: { data: bigint | undefined; isLoading: boolean };
}

export interface UseERC721Result {
  ownerOf: (tokenId: bigint) => { data: Address | undefined; isLoading: boolean; refetch: () => void };
  tokenURI: (tokenId: bigint) => { data: string | undefined; isLoading: boolean; refetch: () => void };
  transferFrom: (from: Address, to: Address, tokenId: bigint) => Promise<Hash>;
  approve: (to: Address, tokenId: bigint) => Promise<Hash>;
  setApprovalForAll: (operator: Address, approved: boolean) => Promise<Hash>;
  isApprovedForAll: (owner: Address, operator: Address) => { data: boolean | undefined; isLoading: boolean; refetch: () => void };
  balanceOf: (owner?: Address) => { data: bigint | undefined; isLoading: boolean; refetch: () => void };
}

export interface UseERC1155Result {
  balanceOf: (owner: Address | undefined, id: bigint) => { data: bigint | undefined; isLoading: boolean; refetch: () => void };
  balanceOfBatch: (owners: Address[], ids: bigint[]) => { data: readonly bigint[] | undefined; isLoading: boolean; refetch: () => void };
  safeTransferFrom: (from: Address, to: Address, id: bigint, amount: bigint, data?: Hex) => Promise<Hash>;
  safeBatchTransferFrom: (from: Address, to: Address, ids: bigint[], amounts: bigint[], data?: Hex) => Promise<Hash>;
  setApprovalForAll: (operator: Address, approved: boolean) => Promise<Hash>;
  isApprovedForAll: (owner: Address, operator: Address) => { data: boolean | undefined; isLoading: boolean; refetch: () => void };
  uri: (id: bigint) => { data: string | undefined; isLoading: boolean; refetch: () => void };
}

export enum ViemErrorCode {
  USER_REJECTED = 'USER_REJECTED',
  INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',
  CONTRACT_REVERT = 'CONTRACT_REVERT',
  CHAIN_MISMATCH = 'CHAIN_MISMATCH',
  NETWORK_ERROR = 'NETWORK_ERROR',
  UNKNOWN = 'UNKNOWN',
}

export interface ParsedError {
  code: ViemErrorCode;
  message: string;
  shortMessage: string;
  raw: unknown;
}
