import { cn } from '@/lib/utils';

const stackItems = [
  {
    name: 'POSTGRESQL',
    logo: '/logos/postgresql.svg',
    badgeClassName: '',
  },
  {
    name: 'NESTJS',
    logo: '/logos/nestjs.svg',
    badgeClassName: '',
  },
  {
    name: 'NEXT.JS',
    logo: '/logos/nextjs.svg',
    badgeClassName: 'dark:rounded-full dark:ring-1 dark:ring-slate-700',
  },
  {
    name: 'DRIZZLE ORM',
    logo: '/logos/drizzle-orm.svg',
    badgeClassName: 'rounded-md bg-slate-900 p-0.5 dark:bg-slate-800',
  },
  {
    name: 'RTK QUERY',
    logo: '/logos/redux.svg',
    badgeClassName: '',
  },
] as const;

export function TechStackStrip() {
  return (
    <section
      aria-label="Technology Stack"
      className="border-y border-slate-200/80 bg-white py-8 dark:border-border dark:bg-surface"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-400 sm:text-sm dark:text-slate-500">
          Powered by a proven stack
        </div>
        <div className="flex flex-wrap items-center justify-center gap-7 md:gap-10 lg:gap-12">
          {stackItems.map(({ name, logo, badgeClassName }) => (
            <div
              key={name}
              className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-500 transition-colors hover:text-[#0b1c30] dark:text-slate-400 dark:hover:text-white"
            >
              <span
                className={cn(
                  'inline-flex h-6 w-6 shrink-0 items-center justify-center opacity-75 grayscale transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0',
                  badgeClassName,
                )}
              >
                <img
                  src={logo}
                  alt=""
                  width={22}
                  height={22}
                  className="h-5 w-5 object-contain"
                  aria-hidden="true"
                />
              </span>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
