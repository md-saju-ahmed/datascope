'use client';
import { useId, useState } from 'react';
import { useGetDatasetsQuery } from '@/store/api/datasets-api';
import { DataFailure, DataLoading } from './data-state';
import { Button } from '@/components/ui/button';
import {
  EMPTY_SELECT_VALUE,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function DatasetPicker({
  value,
  change,
  label = 'Dataset',
  none = 'Choose a dataset',
}: {
  value: string | null;
  change: (value: string | null) => void;
  label?: string;
  none?: string;
}) {
  const [page, setPage] = useState(1);
  const id = useId();
  const result = useGetDatasetsQuery({ page, pageSize: 25 });
  const selected = value ?? EMPTY_SELECT_VALUE;

  return (
    <div className="min-w-0 space-y-3">
      <div className="min-w-0 space-y-2">
        <label htmlFor={id} className="block text-sm font-medium">
          {label}
        </label>
        <Select
          value={selected}
          onValueChange={(next) => {
            change(next === EMPTY_SELECT_VALUE ? null : next);
          }}
        >
          <SelectTrigger id={id} aria-label={label}>
            <SelectValue placeholder={none} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={EMPTY_SELECT_VALUE}>{none}</SelectItem>
            {value && !result.currentData?.data.some((d) => d.id === value) && (
              <SelectItem value={value}>Current selection: {value}</SelectItem>
            )}
            {result.currentData?.data.map((d) => (
              <SelectItem key={d.id} value={d.id}>
                {d.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {result.isError ? (
        <DataFailure
          error={result.error}
          retry={() => {
            void result.refetch();
          }}
        />
      ) : !result.currentData ? (
        <DataLoading />
      ) : (
        <>
          {!result.currentData.data.length && (
            <p className="text-sm text-muted-foreground">
              No datasets available to your account.
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={page === 1 || result.isFetching}
              onClick={() => {
                setPage(page - 1);
              }}
            >
              Previous datasets
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of{' '}
              {Math.max(1, result.currentData.pageInfo.totalPages)}
            </span>
            <Button
              type="button"
              variant="outline"
              disabled={
                !result.currentData.pageInfo.hasNextPage || result.isFetching
              }
              onClick={() => {
                setPage(page + 1);
              }}
            >
              Next datasets
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
