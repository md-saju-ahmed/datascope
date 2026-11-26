'use client';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  useGetDatasetQuery,
  useGetFieldsQuery,
} from '@/store/api/datasets-api';
import { Button } from '@/components/ui/button';
import { DataLoading, DataFailure } from './data-state';

export function FieldBrowser({ datasetId }: { datasetId: string }) {
  const dataset = useGetDatasetQuery(datasetId);
  const fields = useGetFieldsQuery(
    { datasetId },
    { skip: !dataset.currentData || dataset.isError },
  );
  if (dataset.isError || fields.isError)
    return (
      <DataFailure
        error={dataset.error ?? fields.error}
        retry={() => {
          void dataset.refetch();
          if (!fields.isUninitialized) void fields.refetch();
        }}
      />
    );
  if (!dataset.currentData || !fields.currentData) return <DataLoading />;
  return (
    <section className="space-y-6">
      <Link
        href="/datasets"
        className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        Back to Dataset Library
      </Link>
      <header>
        <span className="mb-2.5 inline-flex items-center rounded-full border border-[#0f766e]/25 bg-[#f0fdfa] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0f766e] dark:border-teal-500/30 dark:bg-teal-950/60 dark:text-teal-300">
          Schema Registry
        </span>
        <h1 className="break-words text-2xl font-semibold tracking-tight text-[#0b1c30] dark:text-slate-50">
          {dataset.currentData.data.name}: field information
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Field types and capabilities supplied by this dataset.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {fields.currentData.data
          .filter((field) => field.isVisible)
          .map((field) => (
            <article
              className="rounded-2xl border border-slate-200/90 bg-surface p-5 shadow-2xs dark:border-border"
              key={field.id}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="break-words text-base font-semibold text-[#0b1c30] dark:text-slate-100">
                  {field.label}
                </h2>
                <span className="shrink-0 rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-xs text-muted-foreground">
                  {field.dataType}
                </span>
              </div>
              <p className="mt-1.5 break-words font-mono text-xs text-muted-foreground">
                {field.fieldKey}
              </p>
              <p className="mt-4 text-xs font-medium text-foreground">
                {[
                  field.isSearchable ? 'Searchable' : null,
                  field.isFilterable ? 'Filterable' : null,
                  field.isSortable ? 'Sortable' : null,
                ]
                  .filter(Boolean)
                  .join(' / ') || 'Display only'}
              </p>
            </article>
          ))}
      </div>
      <div>
        <Button asChild>
          <Link href={`/datasets/${datasetId}/explore`}>
            Explore dataset
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
