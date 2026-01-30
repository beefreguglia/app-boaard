'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useRouter } from 'next/navigation';
import { twMerge } from 'tailwind-merge';

interface ModalProps extends Dialog.DialogContentProps {}

export function Modal({ className, ...props }: ModalProps) {
  const router = useRouter();

  function handleOpenChange(open: boolean) {
    if (!open) {
      router.back();
    }
  }

  return (
    <Dialog.Root defaultOpen onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <Dialog.Content
          className={twMerge(
            'fixed top-0 right-0 z-60 h-full w-full max-w-135 overflow-y-auto border-navy-700 border-l bg-navy-950',
            className
          )}
          {...props}
        />
      </Dialog.Portal>
    </Dialog.Root>
  );
}
