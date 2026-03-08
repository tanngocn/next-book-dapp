// Provider
export { ViemProvider, useViemContext, type ViemProviderProps } from './provider/ViemProvider';

// Store
export { walletStore, getPersistedConnector } from './store/walletStore';

// Core
export { defaultChains, defaultTransports, getChainById } from './core/chains';
export { getConnector, getRegisteredConnectors } from './core/connectors';
export { createInjectedConnector } from './core/injectedConnector';
export { createWalletConnectConnector } from './core/walletConnectConnector';

// Base hooks
export { usePublicClient } from './hooks/usePublicClient';
export { useWalletClient } from './hooks/useWalletClient';

// Wallet hooks
export { useWallet } from './hooks/wallet/useWallet';
export { useAccount } from './hooks/wallet/useAccount';
export type { UseAccountReturn } from './hooks/wallet/useAccount';
export { useConnect } from './hooks/wallet/useConnect';
export { useDisconnect } from './hooks/wallet/useDisconnect';
export { useSwitchChain } from './hooks/wallet/useSwitchChain';
export { useChainId } from './hooks/wallet/useChainId';
export { useChains } from './hooks/wallet/useChains';
export { useConnectors } from './hooks/wallet/useConnectors';
export { useReconnect } from './hooks/wallet/useReconnect';

// Account hooks
export { useBalance } from './hooks/account/useBalance';
export { useEnsName } from './hooks/account/useEnsName';
export { useEnsAvatar } from './hooks/account/useEnsAvatar';
export { useEnsAddress } from './hooks/account/useEnsAddress';

// Network hooks
export { useBlockNumber } from './hooks/network/useBlockNumber';
export { useBlock } from './hooks/network/useBlock';
export { useGasPrice } from './hooks/network/useGasPrice';
export { useFeeData } from './hooks/network/useFeeData';
export { useEstimateGas } from './hooks/network/useEstimateGas';

// Contract hooks
export { useContractRead } from './hooks/contract/useContractRead';
export { useContractWrite } from './hooks/contract/useContractWrite';
export { useWriteContract } from './hooks/contract/useWriteContract';
export { useContractEvent } from './hooks/contract/useContractEvent';
export { useReadContracts } from './hooks/contract/useReadContracts';
export { useSimulateContract } from './hooks/contract/useSimulateContract';

// Transaction hooks
export { useSendTransaction } from './hooks/tx/useSendTransaction';
export { useWaitForTransaction } from './hooks/tx/useWaitForTransaction';
export { useTransaction } from './hooks/tx/useTransaction';
export { useTransactionCount } from './hooks/tx/useTransactionCount';

// Sign hooks
export { useSignMessage } from './hooks/sign/useSignMessage';
export { useSignTypedData } from './hooks/sign/useSignTypedData';

// Token hooks
export { useERC20 } from './hooks/tokens/useERC20';
export { useERC721 } from './hooks/tokens/useERC721';
export { useERC1155 } from './hooks/tokens/useERC1155';

// ABIs
export { erc20Abi } from './abis/erc20';
export { erc721Abi } from './abis/erc721';
export { erc1155Abi } from './abis/erc1155';

// Utils
export { parseViemError } from './utils/errors';
export { formatBalance, formatUSD, shortenAddress } from './utils/formatters';
export {
  ZERO_ADDRESS,
  MAX_UINT256,
  BLOCK_EXPLORERS,
  getExplorerUrl,
  getExplorerTxUrl,
  getExplorerAddressUrl,
} from './utils/constants';

// Types
export type {
  ConnectorId,
  Connector,
  ConnectorEventMap,
  ConnectionStatus,
  WalletState,
  ViemConfig,
  UseBalanceResult,
  UseERC20Result,
  UseERC721Result,
  UseERC1155Result,
  ViemErrorCode,
  ParsedError,
} from './types';
