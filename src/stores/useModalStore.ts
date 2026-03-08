import { create } from 'zustand';
import type { Modal } from '@/constants';

interface ModalData {
  [key: string]: unknown;
}

interface ModalState {
  activeModal: Modal | null;
  data: ModalData;
  open: (modal: Modal, data?: ModalData) => void;
  close: () => void;
}

export const useModalStore = create<ModalState>()((set) => ({
  activeModal: null,
  data: {},
  open: (modal, data = {}) => set({ activeModal: modal, data }),
  close: () => set({ activeModal: null, data: {} }),
}));
