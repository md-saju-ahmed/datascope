'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';

export function FormDialog({
  title,
  description,
  trigger,
  children,
}: {
  title: string;
  description: string;
  trigger: ReactNode;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[1px]" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl overflow-y-auto scrollbar-sleek border-l border-border bg-surface p-5 shadow-xl sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <Dialog.Title className="text-xl font-semibold tracking-tight text-[#0b1c30] dark:text-slate-50">
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button
                variant="ghost"
                aria-label="Close dialog"
                className="px-3"
              >
                <X size={16} aria-hidden="true" />
                <span>Close</span>
              </Button>
            </Dialog.Close>
          </div>
          <Dialog.Description className="my-4 text-sm leading-relaxed text-muted-foreground">
            {description}
          </Dialog.Description>
          {open &&
            children(() => {
              setOpen(false);
            })}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
