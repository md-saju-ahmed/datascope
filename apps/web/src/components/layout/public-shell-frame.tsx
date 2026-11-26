'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Footer } from '@/components/layout/footer';

export function PublicShellFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isLanding = pathname === '/';

  return (
    <>
      <main
        className={
          isLanding
            ? 'flex-1'
            : 'mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8'
        }
      >
        {children}
      </main>
      <Footer variant={isLanding ? 'landing' : 'default'} />
    </>
  );
}
