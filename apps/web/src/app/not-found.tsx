import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <main className="hero-glow relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-teal-50/30 to-slate-50/50 px-6 py-16 text-center dark:from-slate-950 dark:via-teal-950/20 dark:to-background">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="-top-24 h-[360px] w-[720px] rounded-full bg-gradient-to-b from-[#0f766e]/10 to-transparent opacity-60 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-md">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f766e] shadow-2xs dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#0f766e] dark:bg-teal-400"
            aria-hidden="true"
          />
          <span>404 &middot; Error</span>
        </div>

        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[#0b1c30] sm:text-4xl dark:text-slate-50">
          Page not found
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          The page you are looking for doesn&rsquo;t exist, was moved, or the
          URL is incorrect.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center justify-center rounded-xl bg-[#0f766e] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#115e59] hover:shadow-sm dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary-hover"
          >
            <ArrowLeft
              size={16}
              className="mr-2 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-slate-50 hover:text-[#0f766e] hover:shadow-xs dark:border-border dark:bg-surface dark:text-slate-200 dark:hover:bg-muted dark:hover:text-teal-400"
          >
            <span>Open Workspace</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
