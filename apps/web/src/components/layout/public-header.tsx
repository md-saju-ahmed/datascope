'use client';

import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { CurrentUser } from '@datascope/contracts';
import {
  ArrowRight,
  Database,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  User,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const landingSections = [
  { href: '#preview', label: 'Explorer' },
  { href: '#features', label: 'Features' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#capabilities', label: 'Scale' },
] as const;

export function PublicHeader({ user }: { user: CurrentUser | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      const csrfRes = await fetch('/api/v1/auth/csrf');
      const csrf = (await csrfRes.json()) as { csrfToken?: string };
      if (csrf.csrfToken) {
        await fetch('/api/v1/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-Token': csrf.csrfToken,
          },
          body: JSON.stringify({}),
        });
      }
    } catch {
      // Allow local redirection even if network fails
    } finally {
      window.location.replace('/login');
    }
  }

  const brandHref = user ? '/dashboard' : '/';
  const isLanding = pathname === '/';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-xs backdrop-blur transition-all supports-[backdrop-filter]:bg-white/85 dark:border-border dark:bg-surface/95 dark:supports-[backdrop-filter]:bg-surface/80">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={brandHref}
          className="flex shrink-0 items-center gap-3 text-xl font-semibold tracking-tight text-[#0b1c30] transition-opacity hover:opacity-90 dark:text-foreground"
        >
          <img
            src="/logo.svg"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 shrink-0"
          />
          <span>DataScope</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Public Navigation"
          className="hidden flex-1 items-center justify-between gap-4 pl-6 md:flex"
        >
          <div
            className={cn(
              'mx-auto items-center gap-5 whitespace-nowrap text-[15px] font-medium text-slate-600 lg:gap-8 dark:text-slate-300',
              user ? 'hidden lg:flex' : 'flex',
            )}
          >
            {landingSections.map((item) => {
              const href = isLanding ? item.href : `/${item.href}`;
              return isLanding ? (
                <a
                  key={item.href}
                  href={href}
                  className="transition-colors hover:text-[#0f766e] dark:hover:text-teal-400"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={href}
                  className="transition-colors hover:text-[#0f766e] dark:hover:text-teal-400"
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-3 whitespace-nowrap lg:gap-5">
            {user ? (
              <div className="flex items-center gap-2.5 lg:gap-3">
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                  <User
                    size={13}
                    className="text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span
                    className="max-w-32 truncate font-medium text-foreground lg:max-w-44"
                    title={user.email}
                  >
                    {user.email}
                  </span>
                  <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {user.role}
                  </span>
                </div>
                <Link
                  href="/dashboard"
                  className="group inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-lg bg-[#0f766e] px-3.5 py-2 text-[14px] font-semibold text-white shadow-xs transition-all hover:bg-[#115e59] hover:shadow-sm dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary-hover"
                >
                  Dashboard
                  <ArrowRight
                    size={14}
                    className="ml-1.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Button
                  variant="outline"
                  disabled={signingOut}
                  onClick={() => {
                    void handleSignOut();
                  }}
                  className="min-h-9 cursor-pointer whitespace-nowrap px-3"
                >
                  {signingOut ? 'Signing out…' : 'Sign out'}
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-4 lg:gap-5">
                <Link
                  href="/login"
                  className="whitespace-nowrap text-[15px] font-medium text-slate-600 transition-colors hover:text-[#0f766e] dark:text-slate-300 dark:hover:text-teal-400"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="group inline-flex min-h-9 items-center justify-center whitespace-nowrap rounded-lg bg-[#0f766e] px-4 py-2 text-[14px] font-semibold text-white shadow-xs transition-all hover:bg-[#115e59] hover:shadow-sm dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary-hover"
                >
                  <span>Sign up</span>
                  <ArrowRight
                    size={15}
                    className="ml-1.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}

            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Navigation Header Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet
            open={open}
            onOpenChange={setOpen}
            trigger={
              <Button
                variant="outline"
                aria-label="Open navigation"
                className="min-h-9 min-w-9 p-0"
              >
                <Menu size={18} />
              </Button>
            }
          >
            <div className="flex flex-1 flex-col justify-between py-2">
              <div className="space-y-4">
                {user && (
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <User size={14} aria-hidden="true" />
                      <span>Signed in as</span>
                    </div>
                    <p
                      className="mt-1 truncate text-sm font-semibold text-foreground"
                      title={user.email}
                    >
                      {user.email}
                    </p>
                    <span className="mt-1.5 inline-block rounded bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {user.role}
                    </span>
                  </div>
                )}

                <nav aria-label="Mobile Navigation" className="space-y-1">
                  <Link
                    href="/"
                    onClick={() => {
                      setOpen(false);
                    }}
                    className={cn(
                      'flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors hover:bg-muted hover:text-foreground',
                      isLanding
                        ? 'bg-primary/10 font-semibold text-primary'
                        : 'text-muted-foreground',
                    )}
                  >
                    Overview
                  </Link>

                  {landingSections.map((item) => {
                    const href = isLanding ? item.href : `/${item.href}`;
                    return isLanding ? (
                      <a
                        key={item.href}
                        href={href}
                        onClick={() => {
                          setOpen(false);
                        }}
                        className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        key={item.href}
                        href={href}
                        onClick={() => {
                          setOpen(false);
                        }}
                        className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    );
                  })}

                  {user ? (
                    <>
                      <Link
                        href="/dashboard"
                        onClick={() => {
                          setOpen(false);
                        }}
                        className={cn(
                          'flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors hover:bg-muted hover:text-foreground',
                          pathname === '/dashboard'
                            ? 'bg-primary/10 font-semibold text-primary'
                            : 'text-muted-foreground',
                        )}
                      >
                        <LayoutDashboard size={18} aria-hidden="true" />
                        Dashboard
                      </Link>
                      <Link
                        href="/datasets"
                        onClick={() => {
                          setOpen(false);
                        }}
                        className={cn(
                          'flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors hover:bg-muted hover:text-foreground',
                          pathname === '/datasets'
                            ? 'bg-primary/10 font-semibold text-primary'
                            : 'text-muted-foreground',
                        )}
                      >
                        <Database size={18} aria-hidden="true" />
                        Dataset Library
                      </Link>
                      <Link
                        href="/search"
                        onClick={() => {
                          setOpen(false);
                        }}
                        className={cn(
                          'flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors hover:bg-muted hover:text-foreground',
                          pathname === '/search'
                            ? 'bg-primary/10 font-semibold text-primary'
                            : 'text-muted-foreground',
                        )}
                      >
                        <Search size={18} aria-hidden="true" />
                        Data Explorer
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        onClick={() => {
                          setOpen(false);
                        }}
                        className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        Sign in
                      </Link>
                      <Link
                        href="/register"
                        onClick={() => {
                          setOpen(false);
                        }}
                        className="flex min-h-11 items-center gap-3 rounded-md bg-[#0f766e] px-3 text-sm font-semibold text-white hover:bg-[#115e59] dark:bg-primary dark:text-primary-foreground"
                      >
                        Sign up
                      </Link>
                    </>
                  )}
                </nav>
              </div>

              {user && (
                <div className="border-t border-border pt-4">
                  <Button
                    variant="outline"
                    disabled={signingOut}
                    onClick={() => {
                      void handleSignOut();
                    }}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2"
                  >
                    <LogOut size={16} aria-hidden="true" />
                    {signingOut ? 'Signing out…' : 'Sign out'}
                  </Button>
                </div>
              )}
            </div>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
