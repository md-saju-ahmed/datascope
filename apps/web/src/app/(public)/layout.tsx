import type { ReactNode } from 'react';
import { getSession } from '@/lib/session';
import { PublicHeader } from '@/components/layout/public-header';
import { PublicShellFrame } from '@/components/layout/public-shell-frame';

export default async function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getSession();

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <PublicHeader user={user} />
      <PublicShellFrame>{children}</PublicShellFrame>
    </div>
  );
}
