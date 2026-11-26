'use client';
import { useEffect, useState } from 'react';
import {
  preferencesSchema,
  preferencePatchSchema,
  type Preferences,
} from '@datascope/contracts';
import {
  useGetPreferencesQuery,
  useUpdatePreferencesMutation,
} from '@/store/api/management-api';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { uiPreferencesSlice } from '@/store/slices/ui-preferences-slice';
import { DataFailure, DataLoading } from '@/features/datasets/data-state';
import { DatasetPicker } from '@/features/datasets/dataset-picker';
import { Button } from '@/components/ui/button';
import { FormDialog } from '@/components/ui/form-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ActionForm } from './form-support';
import { ThemeSelector } from '@/components/layout/theme-toggle';

export function PreferencesBridge() {
  const dispatch = useAppDispatch();
  const result = useGetPreferencesQuery(undefined, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  useEffect(() => {
    if (result.currentData && !result.isError)
      dispatch(
        uiPreferencesSlice.actions.preferencesChanged(result.currentData.data),
      );
  }, [result.currentData, result.isError, dispatch]);
  return null;
}
export function Settings() {
  const result = useGetPreferencesQuery(undefined);
  const user = useAppSelector((s) => s.auth.user);
  const [message, setMessage] = useState('');
  return (
    <section className="max-w-3xl space-y-6">
      <header className="border-b border-border pb-6">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Workspace Preferences
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#0b1c30] dark:text-foreground sm:text-3xl">
          Settings
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Preferences are saved to your account. Explicit Explorer URLs and
          saved views keep their own configuration.
        </p>
      </header>
      <dl className="grid gap-4 rounded-2xl border border-border bg-surface p-6 text-sm shadow-2xs sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Email
          </dt>
          <dd className="mt-1 break-words font-medium text-[#0b1c30] dark:text-foreground">
            {user?.email}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Role
          </dt>
          <dd className="mt-1 font-medium capitalize text-[#0b1c30] dark:text-foreground">
            {user?.role}
          </dd>
        </div>
      </dl>
      <div className="rounded-2xl border border-border bg-surface p-6 text-sm shadow-2xs">
        <h2 className="text-base font-semibold text-[#0b1c30] dark:text-foreground">
          Appearance
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Choose between light mode, dark mode, or system theme preference.
        </p>
        <div className="mt-4">
          <ThemeSelector />
        </div>
      </div>
      {message && (
        <p role="status" className="text-sm font-medium text-primary">
          {message}
        </p>
      )}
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
        <PreferenceForm
          key={JSON.stringify(result.currentData.data)}
          initial={result.currentData.data}
          saved={() => {
            setMessage('Preferences saved.');
          }}
        />
      )}
      <FormDialog
        title="Reset preferences"
        description="Restore comfortable density, 25 rows and no default dataset for your account."
        trigger={<Button variant="outline">Reset preferences</Button>}
      >
        {(close) => (
          <ResetPreferences
            complete={() => {
              setMessage('Preferences reset.');
              close();
            }}
          />
        )}
      </FormDialog>
    </section>
  );
}
function PreferenceForm({
  initial,
  saved,
}: {
  initial: Preferences;
  saved: () => void;
}) {
  const [draft, setDraft] = useState(initial),
    [update] = useUpdatePreferencesMutation();
  const dispatch = useAppDispatch();
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-2xs">
      <ActionForm
        submit="Save preferences"
        complete={saved}
        action={async () => {
          const response = await update(
            preferencePatchSchema.parse(draft),
          ).unwrap();
          dispatch(
            uiPreferencesSlice.actions.preferencesChanged(response.data),
          );
        }}
      >
        <div className="space-y-1.5 text-sm">
          <span className="block font-medium text-[#0b1c30] dark:text-foreground">
            Table density
          </span>
          <Select
            value={draft.density}
            onValueChange={(value) => {
              setDraft({
                ...draft,
                density: preferencesSchema.shape.density.parse(value),
              });
            }}
          >
            <SelectTrigger aria-label="Table density">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="comfortable">Comfortable</SelectItem>
              <SelectItem value="compact">Compact</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5 text-sm">
          <span className="block font-medium text-[#0b1c30] dark:text-foreground">
            Default rows per page
          </span>
          <Select
            value={String(draft.defaultPageSize)}
            onValueChange={(value) => {
              setDraft({
                ...draft,
                defaultPageSize: preferencesSchema.shape.defaultPageSize.parse(
                  Number(value),
                ),
              });
            }}
          >
            <SelectTrigger aria-label="Default rows per page">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[10, 25, 50, 100].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DatasetPicker
          label="Default dataset"
          none="No default dataset"
          value={draft.defaultDatasetId}
          change={(value) => {
            setDraft({ ...draft, defaultDatasetId: value });
          }}
        />
      </ActionForm>
    </div>
  );
}
function ResetPreferences({ complete }: { complete: () => void }) {
  const [update] = useUpdatePreferencesMutation();
  return (
    <ActionForm
      submit="Confirm reset"
      complete={complete}
      action={async () => {
        await update(preferencesSchema.parse({})).unwrap();
      }}
    />
  );
}
