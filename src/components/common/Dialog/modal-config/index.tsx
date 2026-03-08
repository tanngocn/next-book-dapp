import { Modal } from '@/constants';
import { type ComponentType, lazy } from 'react';

export interface ModalConfig {
  title: string;
  description?: string;
  Component: ComponentType;
  closeable?: boolean;
  clickableOutside?: boolean;
}

// Lazy imports to keep bundle size small – each modal is only loaded when needed.

const ModalAuthorize = lazy(
  () => import('@/components/common/Dialog/Authorize/')
);

const ModalLogin = lazy(
  () => import('@/components/common/Dialog/Login/')
);

const ModalRegister = lazy(
  () => import('@/components/common/Dialog/Register/')
);

export const MODAL_CONFIG: Partial<Record<Modal, ModalConfig>> = {
  [Modal.Connect]: {
    title: 'Connect Wallet',
    description: 'Choose a wallet to connect.',
    Component: ModalAuthorize,
    closeable: true,
    clickableOutside: true,
  },
  [Modal.Login]: {
    title: 'Sign In',
    description: 'Sign in to your account to continue.',
    Component: ModalLogin,
    closeable: true,
    clickableOutside: true,
  },
  [Modal.Register]: {
    title: 'Create Account',
    description: 'Register a new account to get started.',
    Component: ModalRegister,
    closeable: true,
    clickableOutside: true,
  },
};
