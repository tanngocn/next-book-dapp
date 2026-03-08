import { BaseError } from 'viem';
import { ViemErrorCode, type ParsedError } from '../types';

const USER_REJECTED_CODES = [4001, 4100];
const CHAIN_MISMATCH_CODES = [4902];

export function parseViemError(error: unknown): ParsedError {
  if (error instanceof BaseError) {
    const rootCause = error.walk();

    if (
      error.name === 'UserRejectedRequestError' ||
      (rootCause as any)?.code === 4001
    ) {
      return {
        code: ViemErrorCode.USER_REJECTED,
        message: 'Transaction was rejected by the user.',
        shortMessage: 'User rejected',
        raw: error,
      };
    }

    if (
      error.name === 'InsufficientFundsError' ||
      error.message.toLowerCase().includes('insufficient funds')
    ) {
      return {
        code: ViemErrorCode.INSUFFICIENT_FUNDS,
        message: 'Insufficient funds for this transaction.',
        shortMessage: 'Insufficient funds',
        raw: error,
      };
    }

    if (
      error.name === 'ContractFunctionRevertedError' ||
      error.name === 'ContractFunctionExecutionError'
    ) {
      return {
        code: ViemErrorCode.CONTRACT_REVERT,
        message: error.shortMessage || error.message,
        shortMessage: 'Contract reverted',
        raw: error,
      };
    }

    if (error.name === 'ChainMismatchError') {
      return {
        code: ViemErrorCode.CHAIN_MISMATCH,
        message: 'Connected to the wrong network.',
        shortMessage: 'Wrong network',
        raw: error,
      };
    }

    return {
      code: ViemErrorCode.UNKNOWN,
      message: error.shortMessage || error.message,
      shortMessage: error.shortMessage || 'Unknown error',
      raw: error,
    };
  }

  // WalletConnect throws plain Error with specific messages when user closes modal
  if (error instanceof Error) {
    const msg = error.message.toLowerCase();
    if (
      msg.includes('user rejected') ||
      msg.includes('user cancelled') ||
      msg.includes('user canceled') ||
      msg.includes('connection request reset') ||
      msg.includes('dismissed') ||
      msg.includes('rejected the request') ||
      msg.includes('proposal expired')
    ) {
      return {
        code: ViemErrorCode.USER_REJECTED,
        message: 'Connection was cancelled.',
        shortMessage: 'User cancelled',
        raw: error,
      };
    }
  }

  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as any).code;

    if (USER_REJECTED_CODES.includes(code)) {
      return {
        code: ViemErrorCode.USER_REJECTED,
        message: 'Transaction was rejected by the user.',
        shortMessage: 'User rejected',
        raw: error,
      };
    }

    if (CHAIN_MISMATCH_CODES.includes(code)) {
      return {
        code: ViemErrorCode.CHAIN_MISMATCH,
        message: 'Requested chain is not available.',
        shortMessage: 'Chain not available',
        raw: error,
      };
    }
  }

  if (error instanceof TypeError && error.message.includes('fetch')) {
    return {
      code: ViemErrorCode.NETWORK_ERROR,
      message: 'Network request failed. Check your internet connection.',
      shortMessage: 'Network error',
      raw: error,
    };
  }

  const message = error instanceof Error ? error.message : String(error);
  return {
    code: ViemErrorCode.UNKNOWN,
    message,
    shortMessage: message.slice(0, 80),
    raw: error,
  };
}
