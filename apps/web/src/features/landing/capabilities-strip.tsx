import { BarChart3, Database, SlidersHorizontal, Users } from 'lucide-react';

const metrics = [
  {
    value: '100,000+',
    label: 'Seeded Records',
    icon: Database,
  },
  {
    value: '10–100',
    label: 'Bounded Page Sizes',
    icon: SlidersHorizontal,
  },
  {
    value: '3 Roles',
    label: 'RBAC Access Tiers',
    icon: Users,
  },
  {
    value: '6 Metrics',
    label: 'SQL Analytics Views',
    icon: BarChart3,
  },
] as const;

export function CapabilitiesStrip() {
  return (
    <section
      id="capabilities"
      aria-label="Platform Capabilities"
      className="scroll-mt-20 border-y border-slate-200/80 bg-white py-12 dark:border-border dark:bg-surface"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-8 px-6 text-center md:grid-cols-4 md:gap-8 md:divide-x md:divide-slate-200/80 dark:md:divide-border">
        {metrics.map(({ value, label, icon: Icon }) => (
          <div key={label} className="flex flex-col items-center">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
              <Icon size={18} aria-hidden="true" />
            </div>
            <div className="text-2xl font-semibold tracking-tight text-[#0b1c30] sm:text-3xl dark:text-slate-50">
              {value}
            </div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
