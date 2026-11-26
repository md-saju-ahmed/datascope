import Link from 'next/link';
import { Compass, Database, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WorkspaceNotFound() {
  return (
    <section
      role="status"
      aria-labelledby="not-found-heading"
      className="mx-auto my-10 max-w-lg rounded-2xl border border-slate-200/90 bg-surface p-8 text-center shadow-xs dark:border-border"
    >
      <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
        <Compass className="size-6" aria-hidden="true" />
      </div>

      <div className="mb-2 inline-flex items-center rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3 py-0.5 text-xs font-semibold text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
        Dataset or resource unavailable
      </div>

      <h1
        id="not-found-heading"
        className="text-xl font-semibold tracking-tight text-[#0b1c30] sm:text-2xl dark:text-slate-50"
      >
        Page not found
      </h1>

      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        The requested dataset, view, or record could not be found. It may have
        been deleted or you may not have permission to view it.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button asChild className="min-h-10 px-4 text-xs">
          <Link href="/datasets">
            <Database className="size-3.5" aria-hidden="true" />
            Browse Datasets
          </Link>
        </Button>

        <Button asChild variant="outline" className="min-h-10 px-4 text-xs">
          <Link href="/dashboard">
            <Home className="size-3.5" aria-hidden="true" />
            Workspace Dashboard
          </Link>
        </Button>
      </div>
    </section>
  );
}
