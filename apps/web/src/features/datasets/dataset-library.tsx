'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Database, ArrowRight, RefreshCw } from 'lucide-react';
import { useGetDatasetsQuery } from '@/store/api/datasets-api';
import { useAppDispatch } from '@/store/hooks';
import { datasetSlice } from '@/store/slices/dataset-slice';
import { Button } from '@/components/ui/button';
import { DataLoading, DataFailure } from './data-state';

export function DatasetLibrary() {
  const [page, setPage] = useState(1);
  const dispatch = useAppDispatch();
  const result = useGetDatasetsQuery({ page, pageSize: 10 });
  const data = result.currentData;
  return (
    <section className="space-y-7">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="mb-2.5 inline-flex items-center rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
            Discover your data
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-[#0b1c30] sm:text-3xl dark:text-slate-50">
            Dataset Library
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Choose a dataset to explore. Only datasets available to your account
            appear here.
          </p>
        </div>
        <Button
          variant="outline"
          disabled={result.isFetching}
          onClick={() => {
            void result.refetch();
          }}
        >
          <RefreshCw size={15} aria-hidden="true" />
          Refresh datasets
        </Button>
      </header>
      {result.isError ? (
        <DataFailure
          error={result.error}
          retry={() => {
            void result.refetch();
          }}
        />
      ) : !data ? (
        <DataLoading />
      ) : (
        <>
          <p role="status" className="text-sm text-muted-foreground">
            {result.isFetching
              ? 'Refreshing datasets...'
              : `${String(data.pageInfo.total)} datasets available`}
          </p>
          {!data.data.length ? (
            <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
                <Database size={22} aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-[#0b1c30] dark:text-slate-50">
                No datasets available to your account
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Ask your administrator for dataset access, then refresh this
                page.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 xl:grid-cols-2">
              {data.data.map((dataset) => (
                <article
                  key={dataset.id}
                  className="flex min-w-0 flex-col rounded-2xl border border-slate-200/90 bg-surface p-6 shadow-2xs transition-colors hover:border-[#0f766e]/40 dark:border-border dark:hover:border-teal-500/40"
                >
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0f766e]/20 bg-[#f0fdfa] text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-400">
                      <Database size={20} aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium capitalize text-muted-foreground">
                      {dataset.effectivePermission} access
                    </span>
                  </div>
                  <h2 className="break-words text-lg font-semibold text-[#0b1c30] dark:text-slate-100">
                    {dataset.name}
                  </h2>
                  <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">
                    {dataset.description || 'No description provided.'}
                  </p>
                  <dl className="my-6 grid grid-cols-2 gap-4 rounded-xl border border-border/70 bg-muted/30 p-4 text-sm">
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">
                        Records
                      </dt>
                      <dd className="mt-1 font-semibold text-foreground tabular-nums">
                        {BigInt(dataset.recordCount).toLocaleString('en-US')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">
                        Category
                      </dt>
                      <dd className="mt-1 break-words font-medium text-foreground">
                        {dataset.category}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">
                        Source
                      </dt>
                      <dd className="mt-1 break-words text-foreground">
                        {dataset.source}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">
                        Updated (UTC)
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-foreground">
                        {dataset.updatedAt.slice(0, 10)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-muted-foreground">
                        Created (UTC)
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-foreground">
                        {dataset.createdAt.slice(0, 10)}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-border/70 pt-5">
                    <Button asChild>
                      <Link
                        href={`/datasets/${dataset.id}/explore`}
                        onClick={() => {
                          dispatch(
                            datasetSlice.actions.activeDatasetChanged(
                              dataset.id,
                            ),
                          );
                        }}
                      >
                        Explore dataset{' '}
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </Button>
                    <Link
                      href={`/datasets/${dataset.id}/fields`}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
                    >
                      View field information
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
          <nav aria-label="Dataset pages" className="flex items-center gap-4">
            <Button
              variant="outline"
              disabled={page === 1 || result.isFetching}
              onClick={() => {
                setPage(page - 1);
              }}
            >
              Previous datasets
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of {Math.max(1, data.pageInfo.totalPages)}
            </span>
            <Button
              variant="outline"
              disabled={!data.pageInfo.hasNextPage || result.isFetching}
              onClick={() => {
                setPage(page + 1);
              }}
            >
              Next datasets
            </Button>
          </nav>
        </>
      )}
    </section>
  );
}
