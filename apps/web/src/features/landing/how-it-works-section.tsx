import { Box, ShieldCheck, Zap } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Discover Catalog',
    description:
      'Browse permitted datasets in the library and inspect searchable, filterable, and sortable field metadata.',
    footer: 'Dataset Library · Field Registry · RBAC',
    icon: Box,
  },
  {
    step: '02',
    title: 'Validate Queries',
    description:
      'Compose multi-condition AND filters, numeric/date ranges, and multi-column sorts validated against shared Zod contracts.',
    footer: 'Zod Contracts · Parameterized SQL',
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Analyze & Share',
    description:
      'Paginate large tables server-side, save and share authorized views, review search history, and inspect aggregate analytics.',
    footer: 'Bounded Paging · Saved Views · CSV Export',
    icon: Zap,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="workflow"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/80 py-20 dark:border-border dark:bg-background"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
            How It Works
          </span>
          <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#0b1c30] sm:text-3xl lg:text-4xl dark:text-slate-50">
            From raw datasets to actionable insights.
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            A streamlined workflow designed to browse governed datasets,
            validate compound searches, and analyze enterprise records.
          </p>
        </div>

        {/* 3-Step Cards */}
        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map(({ step, title, description, footer, icon: Icon }) => (
            <div
              key={step}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xs transition-all hover:border-[#0f766e]/50 hover:shadow-sm dark:border-slate-800 dark:bg-surface dark:hover:border-teal-500/50"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#0f766e] dark:text-teal-400">
                    {step}
                  </span>
                </div>
                <h3 className="mb-2.5 text-lg font-semibold tracking-tight text-[#0b1c30] dark:text-slate-100">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {description}
                </p>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {footer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
