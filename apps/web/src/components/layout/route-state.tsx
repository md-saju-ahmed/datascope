import { ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export function AccessDenied() {
  return (
    <section className="mx-auto my-6 max-w-xl rounded-2xl border border-slate-200/90 bg-surface p-8 text-center shadow-xs dark:border-border">
      <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl border border-destructive/25 bg-destructive/10 text-destructive">
        <ShieldAlert className="size-6" aria-hidden="true" />
      </div>
      <div className="mb-2 inline-flex items-center rounded-full border border-destructive/25 bg-destructive/10 px-3 py-0.5 text-xs font-semibold text-destructive">
        403 &middot; Restricted
      </div>
      <h1 className="text-2xl font-semibold tracking-tight text-[#0b1c30] dark:text-slate-50">
        Access denied
      </h1>
      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
        Your account does not have access to this area.
      </p>
      <div className="mt-6">
        <Button asChild>
          <Link href="/dashboard">Back to overview</Link>
        </Button>
      </div>
    </section>
  );
}
export function RouteLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="space-y-7 animate-pulse"
    >
      <span className="sr-only">Loading page…</span>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2.5">
          <Skeleton className="h-5 w-28 rounded-full" />
          <Skeleton className="h-8 w-52 rounded-lg" />
          <Skeleton className="h-4 w-72 max-w-full rounded" />
        </div>
        <Skeleton className="h-10 w-32 rounded-lg" />
      </header>

      {/* Metric Cards Skeleton */}
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-2xs"
          >
            <Skeleton className="h-4 w-28 rounded" />
            <Skeleton className="h-8 w-16 rounded" />
            <Skeleton className="h-3.5 w-44 rounded" />
          </div>
        ))}
      </div>

      {/* Content Grid Skeleton */}
      <div className="grid gap-5 xl:grid-cols-2">
        {[1, 2].map((n) => (
          <div
            key={n}
            className="space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-2xs"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="size-8 rounded-lg" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <Skeleton className="h-5 w-2/3 rounded" />
            <Skeleton className="h-4 w-full rounded" />
            <div className="grid grid-cols-2 gap-4 py-2">
              <Skeleton className="h-8 rounded" />
              <Skeleton className="h-8 rounded" />
            </div>
            <div className="flex gap-3 border-t border-border pt-4">
              <Skeleton className="h-9 w-28 rounded-lg" />
              <Skeleton className="h-9 w-36 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export function FoundationPage({ title }: { title: string }) {
  return (
    <section className="max-w-3xl">
      <p className="mb-2 inline-flex items-center rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
        Workspace
      </p>
      <h1 className="text-2xl font-semibold tracking-tight text-[#0b1c30] dark:text-slate-50">
        {title}
      </h1>
      <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-2xs">
        <h2 className="font-semibold">Workspace foundation</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          This area is not available yet.
        </p>
      </div>
    </section>
  );
}
