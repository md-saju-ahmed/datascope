'use client';
import Link from 'next/link';
import {
  ArrowRight,
  Bookmark,
  Database,
  History,
  RefreshCw,
} from 'lucide-react';
import { useGetDatasetsQuery } from '@/store/api/datasets-api';
import {
  useGetSearchHistoryQuery,
  useGetSavedViewsQuery,
} from '@/store/api/views-api';
import { useAppSelector } from '@/store/hooks';
import { DataFailure, DataLoading } from '@/features/datasets/data-state';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { PlatformSummary } from './analytics';
import { Metric } from './widgets';

const freshness = { refetchOnFocus: true, refetchOnReconnect: true };
export function Overview() {
  const user = useAppSelector((s) => s.auth.user);
  const datasets = useGetDatasetsQuery({ page: 1, pageSize: 10 }, freshness);
  const history = useGetSearchHistoryQuery(
    { page: 1, pageSize: 10 },
    freshness,
  );
  const views = useGetSavedViewsQuery({ page: 1, pageSize: 10 }, freshness);
  return (
    <section className="space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="mb-2.5 inline-flex items-center rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
            Your workspace
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0b1c30] sm:text-3xl dark:text-slate-50">
            Overview
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Pick up your data work with authorized datasets, views and searches.
          </p>
        </div>
        <Button asChild>
          <Link href="/datasets" prefetch={false}>
            Explore data
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      </header>
      {user?.role === 'admin' && <PlatformSummary />}
      <div className="grid gap-4 md:grid-cols-3">
        {datasets.currentData ? (
          <Metric
            label="Available datasets"
            value={String(datasets.currentData.pageInfo.total)}
            note="Datasets currently available to your account"
          />
        ) : (
          <section
            aria-label="Loading available datasets"
            className="min-w-0 animate-pulse space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-2xs"
          >
            <Skeleton className="h-4 w-32 rounded" />
            <Skeleton className="h-9 w-20 rounded" />
            <Skeleton className="h-3.5 w-48 rounded" />
          </section>
        )}
        {views.currentData ? (
          <Metric
            label="Available saved views"
            value={String(views.currentData.pageInfo.total)}
            note="Owned and authorized shared views"
          />
        ) : (
          <section
            aria-label="Loading available saved views"
            className="min-w-0 animate-pulse space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-2xs"
          >
            <Skeleton className="h-4 w-36 rounded" />
            <Skeleton className="h-9 w-20 rounded" />
            <Skeleton className="h-3.5 w-44 rounded" />
          </section>
        )}
        {history.currentData ? (
          <Metric
            label="Recent executed searches"
            value={String(history.currentData.pageInfo.total)}
            note="Your retained search history, not a lifetime total"
          />
        ) : (
          <section
            aria-label="Loading recent searches"
            className="min-w-0 animate-pulse space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-2xs"
          >
            <Skeleton className="h-4 w-40 rounded" />
            <Skeleton className="h-9 w-20 rounded" />
            <Skeleton className="h-3.5 w-52 rounded" />
          </section>
        )}
      </div>
      <section aria-label="Dataset shortcuts" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#0b1c30] dark:text-slate-100">
            Explore a dataset
          </h2>
          <Button
            variant="outline"
            disabled={datasets.isFetching}
            onClick={() => {
              void datasets.refetch();
            }}
          >
            <RefreshCw size={15} aria-hidden="true" />
            Refresh datasets
          </Button>
        </div>
        {datasets.isError ? (
          <DataFailure
            error={datasets.error}
            retry={() => {
              void datasets.refetch();
            }}
          />
        ) : !datasets.currentData ? (
          <DataLoading count={2} />
        ) : (
          <>
            {!datasets.currentData.data.length && (
              <div className="rounded-2xl border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
                No datasets available to your account. Ask your administrator
                for access.
              </div>
            )}
            <div className="grid gap-4 xl:grid-cols-2">
              {datasets.currentData.data.map((dataset) => (
                <article
                  key={dataset.id}
                  className="min-w-0 space-y-3 rounded-2xl border border-slate-200/90 bg-surface p-5 shadow-2xs transition-colors hover:border-[#0f766e]/40 dark:border-border dark:hover:border-teal-500/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
                        <Database size={17} aria-hidden="true" />
                      </div>
                      <h3 className="break-words text-base font-semibold text-[#0b1c30] dark:text-slate-100">
                        {dataset.name}
                      </h3>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-xs font-medium capitalize text-muted-foreground">
                      {dataset.effectivePermission} access
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {BigInt(dataset.recordCount).toLocaleString('en-US')}{' '}
                    records
                  </p>
                  <div className="flex flex-wrap gap-4 border-t border-border/70 pt-3">
                    <Link
                      href={`/datasets/${dataset.id}/explore`}
                      prefetch={false}
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      Open Explorer
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    {(user?.role === 'admin' ||
                      dataset.effectivePermission === 'analyze' ||
                      dataset.effectivePermission === 'manage') && (
                      <Link
                        href={`/analytics?datasetId=${dataset.id}`}
                        prefetch={false}
                        className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground hover:text-foreground hover:underline"
                      >
                        View analytics
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
            <Link
              href="/datasets"
              prefetch={false}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Browse all datasets
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </>
        )}
      </section>
      <div className="grid gap-5 xl:grid-cols-2">
        <section
          aria-label="Recent searches"
          className="flex min-w-0 flex-col space-y-4 rounded-2xl border border-slate-200/90 bg-surface p-5 shadow-2xs dark:border-border"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
              <History size={16} aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-[#0b1c30] dark:text-slate-100">
              Recent searches
            </h2>
          </div>
          {history.isError ? (
            <DataFailure
              error={history.error}
              retry={() => {
                void history.refetch();
              }}
            />
          ) : !history.currentData ? (
            <DataLoading variant="rows" count={3} />
          ) : (
            <>
              {!history.currentData.data.length && (
                <p className="text-sm text-muted-foreground">
                  No queries have been executed yet.
                </p>
              )}
              <ol className="space-y-3">
                {history.currentData.data.slice(0, 5).map((entry) => (
                  <li
                    key={entry.id}
                    className="min-w-0 border-b border-border/70 pb-3 last:border-0 last:pb-0"
                  >
                    <p className="break-words text-sm font-medium text-foreground">
                      {entry.normalizedQuery.q || 'All indexed text'} &middot;{' '}
                      {entry.normalizedQuery.conditions.length} filters
                    </p>
                    <time
                      className="break-words text-xs text-muted-foreground"
                      dateTime={entry.executedAt}
                    >
                      {entry.executedAt} (UTC)
                    </time>
                  </li>
                ))}
              </ol>
            </>
          )}
          <Link
            href="/history"
            prefetch={false}
            className="mt-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Open search history to run again
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
        <section
          aria-label="Saved view shortcuts"
          className="flex min-w-0 flex-col space-y-4 rounded-2xl border border-slate-200/90 bg-surface p-5 shadow-2xs dark:border-border"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
              <Bookmark size={16} aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold text-[#0b1c30] dark:text-slate-100">
              Available saved views
            </h2>
          </div>
          {views.isError ? (
            <DataFailure
              error={views.error}
              retry={() => {
                void views.refetch();
              }}
            />
          ) : !views.currentData ? (
            <DataLoading variant="rows" count={3} />
          ) : (
            <>
              {!views.currentData.data.length && (
                <p className="text-sm text-muted-foreground">
                  No saved views are available yet.
                </p>
              )}
              <ul className="space-y-3">
                {views.currentData.data.slice(0, 5).map((view) => (
                  <li
                    key={view.id}
                    className="break-words border-b border-border/70 pb-3 text-sm font-medium text-foreground last:border-0 last:pb-0"
                  >
                    {view.name}
                  </li>
                ))}
              </ul>
            </>
          )}
          <Link
            href="/saved-views"
            prefetch={false}
            className="mt-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Open saved views
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </section>
  );
}
