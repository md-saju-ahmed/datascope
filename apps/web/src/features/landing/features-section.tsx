import { FileText, Puzzle, Search, ShieldCheck } from 'lucide-react';

const features = [
  {
    title: 'Curated Dataset Discovery',
    description:
      'Explore authorized datasets backed by PostgreSQL tsvector full-text search and pg_trgm trigram partial matching.',
    icon: Search,
  },
  {
    title: 'Context-Rich Metadata',
    description:
      'Inspect typed field definitions, filterable operators, related records, and change history directly in the Explorer.',
    icon: FileText,
  },
  {
    title: 'Contract & Access Controls',
    description:
      'Enforce Admin, Analyst, and Viewer permissions plus dataset-level grants with HttpOnly sessions and CSRF validation.',
    icon: ShieldCheck,
  },
  {
    title: 'API & Export Ready',
    description:
      'OpenAPI-documented REST endpoints, URL-synchronized query permalinks, and bounded CSV exports for selected records.',
    icon: Puzzle,
  },
] as const;

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-20 bg-white py-24 dark:bg-surface"
    >
      <div className="mx-auto max-w-[1280px] px-6 text-center">
        {/* Centered Eyebrow */}
        <span className="rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
          Why DataScope
        </span>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#0b1c30] sm:text-3xl lg:text-4xl dark:text-slate-50">
          Engineered for high-volume, bounded-by-contract data.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
          Explore large structured datasets without loading entire tables into
          memory. DataScope pairs PostgreSQL indexing with typed query contracts
          and dataset-level access control.
        </p>

        {/* 4 Equal Width Feature Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 text-left md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 shadow-xs transition-all hover:border-[#0f766e]/50 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-teal-500/50"
            >
              <div>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-[#0b1c30] dark:text-slate-100">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
