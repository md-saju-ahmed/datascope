import type { CurrentUser } from '@datascope/contracts';
import { ArrowRight, Check, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

const heroHighlights = [
  'Server-side pagination',
  'FTS & trigram search',
  'API & export ready',
] as const;

export function HeroSection({ user }: { user: CurrentUser | null }) {
  return (
    <section className="hero-glow relative overflow-hidden bg-gradient-to-b from-white via-teal-50/30 to-slate-50/50 pt-12 pb-0 dark:from-slate-950 dark:via-teal-950/20 dark:to-background">
      {/* Ambient Glow Decoration */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="-top-20 h-[400px] w-[800px] rounded-full bg-gradient-to-b from-[#0f766e]/10 to-transparent opacity-60 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        {/* Centered Hero Copy & CTAs */}
        <div className="mx-auto max-w-3xl space-y-6 pt-4 text-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f766e] shadow-2xs dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
            <span
              className="h-2 w-2 animate-pulse rounded-full bg-[#0f766e] dark:bg-teal-400"
              aria-hidden="true"
            />
            <span>Enterprise Data Discovery</span>
          </div>

          {/* Hero Title */}
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-tight text-[#0b1c30] sm:text-5xl lg:text-[52px] dark:text-slate-50">
            Find the signal.{' '}
            <span className="text-[#0f766e] dark:text-teal-400">
              Keep the context.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-base font-normal leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Discover, search, and analyze large enterprise datasets with typed
            field metadata, multi-condition filtering, and role-based access
            &mdash; without downloading entire tables.
          </p>

          {/* CTA Action Row Centered */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center justify-center rounded-xl bg-[#0f766e] px-6 py-3.5 text-[15px] font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#115e59] hover:shadow-sm dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary-hover"
                >
                  <span>Open Workspace</span>
                  <ArrowRight
                    size={16}
                    className="ml-2 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/datasets"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-[15px] font-medium text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-slate-50 hover:text-[#0f766e] hover:shadow-xs dark:border-border dark:bg-surface dark:text-slate-200 dark:hover:bg-muted dark:hover:text-teal-400"
                >
                  <span>Browse Datasets</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="group inline-flex items-center justify-center rounded-xl bg-[#0f766e] px-6 py-3.5 text-[15px] font-semibold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#115e59] hover:shadow-sm dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary-hover"
                >
                  <span>Explore Datasets</span>
                  <ArrowRight
                    size={16}
                    className="ml-2 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-[15px] font-medium text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-slate-50 hover:text-[#0f766e] hover:shadow-xs dark:border-border dark:bg-surface dark:text-slate-200 dark:hover:bg-muted dark:hover:text-teal-400"
                >
                  <span>Create Viewer Account</span>
                </Link>
              </>
            )}
          </div>

          {/* Inline Checkmarks Centered */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            {heroHighlights.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span
                  className="flex h-4 w-4 items-center justify-center rounded-full bg-teal-50 text-[#0f766e] dark:bg-teal-950 dark:text-teal-400"
                  aria-hidden="true"
                >
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Blank Image Demo Placeholder Showcase Below */}
        <div id="preview" className="mx-auto mt-14 max-w-5xl scroll-mt-24">
          <div className="rounded-t-2xl border-x border-t border-b-0 border-slate-200/90 bg-gradient-to-b from-slate-200/70 to-slate-200/25 px-2 pt-2 pb-0 shadow-lg dark:border-slate-800 dark:from-slate-800/70 dark:to-slate-900/40">
            <div
              role="img"
              aria-label="DataScope workspace demo preview placeholder"
              className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-t-xl rounded-b-none border-x border-t border-b-0 border-dashed border-slate-200 bg-white/95 p-8 text-center dark:border-slate-800 dark:bg-slate-950/90"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500">
                <ImageIcon size={22} aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  Workspace Preview Image
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  16:9 demo screenshot placeholder
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
