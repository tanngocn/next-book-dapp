'use client';

import { Suspense } from 'react';
import { useModalStore } from '@/stores/useModalStore';
import { MODAL_CONFIG } from './modal-config';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';

function ModalFallback() {
  return (
    <div className="flex items-center justify-center py-10">
      <Loader2 className="size-6 animate-spin text-muted-foreground" />
    </div>
  );
}

export function ModalManager() {
  const { activeModal, close } = useModalStore();

  if (!activeModal) return null;

  const config = MODAL_CONFIG[activeModal];
  if (!config) return null;

  const { Component, title, description, closeable = true, clickableOutside = true } = config;

  return (
    <Dialog
      open={!!activeModal}
      onOpenChange={(open) => {
        if (!open && closeable) close();
      }}
    >
      <DialogContent
        showCloseButton={closeable}
        onPointerDownOutside={(e) => {
          if (!clickableOutside) e.preventDefault();
        }}
        onEscapeKeyDown={(e) => {
          if (!closeable) e.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <Suspense fallback={<ModalFallback />}>
          <Component />
        </Suspense>
      </DialogContent>
    </Dialog>
  );
}
