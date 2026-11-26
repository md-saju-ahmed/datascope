'use client';

import Link from 'next/link';
import { LogOut, type LucideIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export interface AccountMenuLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

/** Circular user avatar button with dropdown containing identity, role, navigation links, and sign out. */
export function UserAccountMenu({
  email,
  role,
  links,
  signingOut,
  onSignOut,
}: {
  email: string;
  role: string;
  links: readonly AccountMenuLink[];
  signingOut: boolean;
  onSignOut: () => void;
}) {
  const initial = email.charAt(0).toUpperCase() || 'U';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          title={`${email} (${role})`}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] text-sm font-semibold text-[#0f766e] shadow-2xs transition-colors hover:bg-[#ccfbf1]/60 focus-visible:outline-2 focus-visible:outline-ring dark:border-teal-500/35 dark:bg-teal-950/70 dark:text-teal-300 dark:hover:bg-teal-900/70"
        >
          {initial}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <div className="px-2.5 py-2">
          <p className="text-xs font-medium text-muted-foreground">
            Signed in as
          </p>
          <p
            className="mt-0.5 truncate text-sm font-semibold text-[#0b1c30] dark:text-foreground"
            title={email}
          >
            {email}
          </p>
          <span className="mt-1.5 inline-flex items-center rounded-full border border-[#0f766e]/20 bg-[#f0fdfa] px-2 py-0.5 text-[11px] font-semibold capitalize text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
            {role}
          </span>
        </div>
        <DropdownMenuSeparator />
        {links.map(({ href, label, icon: Icon }) => (
          <DropdownMenuItem key={href} asChild>
            <Link href={href}>
              <Icon
                size={15}
                className="text-muted-foreground"
                aria-hidden="true"
              />
              <span>{label}</span>
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={signingOut}
          onSelect={onSignOut}
          className="text-destructive focus:text-destructive"
        >
          <LogOut size={15} aria-hidden="true" />
          <span>{signingOut ? 'Signing out…' : 'Sign out'}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
