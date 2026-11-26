'use client';
import { useId, useState } from 'react';
import { permissionSchema, uuidParamSchema } from '@datascope/contracts';
import { useGetUsersQuery } from '@/store/api/management-api';
import {
  useGetPermissionsQuery,
  useSetPermissionMutation,
  useRevokePermissionMutation,
} from '@/store/api/datasets-api';
import { DatasetPicker } from '@/features/datasets/dataset-picker';
import { DataFailure, DataLoading } from '@/features/datasets/data-state';
import { Button } from '@/components/ui/button';
import { FormDialog } from '@/components/ui/form-dialog';
import {
  EMPTY_SELECT_VALUE,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ActionForm, control } from '@/features/settings/form-support';
export function PermissionsManager() {
  const [datasetId, setDatasetId] = useState<string | null>(null);
  return (
    <section className="max-w-4xl space-y-6">
      <header className="border-b border-border pb-6">
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Access Control
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#0b1c30] dark:text-foreground sm:text-3xl">
          Dataset permissions
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Read grants browsing; analyze adds advanced search, analytics and
          export for Analysts. Manage includes lower grants. Role limits still
          apply; Admins have platform access.
        </p>
      </header>
      <DatasetPicker value={datasetId} change={setDatasetId} />
      {datasetId && <GrantList key={datasetId} datasetId={datasetId} />}
    </section>
  );
}
function GrantList({ datasetId }: { datasetId: string }) {
  const [page, setPage] = useState(1),
    [message, setMessage] = useState('');
  const result = useGetPermissionsQuery({ datasetId, page, pageSize: 10 });
  return (
    <div className="space-y-5">
      <FormDialog
        title="Grant dataset access"
        description="Choose an enabled user and permission. A dataset grant does not change their role."
        trigger={<Button>Grant or update access</Button>}
      >
        {(close) => (
          <GrantEditor
            datasetId={datasetId}
            complete={() => {
              setMessage('Dataset access updated.');
              close();
            }}
          />
        )}
      </FormDialog>
      <Button
        className="ml-3"
        variant="outline"
        disabled={result.isFetching}
        onClick={() => {
          void result.refetch();
        }}
      >
        Refresh permissions
      </Button>
      {message && <p role="status">{message}</p>}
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
            <p>No explicit grants for this dataset.</p>
          )}
          <ul className="space-y-3">
            {result.currentData.data.map((grant) => (
              <li
                key={grant.userId}
                className="min-w-0 space-y-3 rounded-2xl border border-border bg-surface p-6 shadow-2xs"
              >
                <p className="break-words text-sm font-medium text-[#0b1c30] dark:text-foreground">
                  User {grant.userId}
                </p>
                <p className="text-sm">
                  Permission: <strong>{grant.permission}</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Updated {grant.updatedAt} (UTC)
                </p>
                <FormDialog
                  title="Revoke dataset access"
                  description={`Remove the explicit grant for user ${grant.userId}. Access through this grant and shared views will stop; Admin platform access remains.`}
                  trigger={<Button variant="outline">Revoke access</Button>}
                >
                  {(close) => (
                    <RevokeGrant
                      datasetId={datasetId}
                      userId={grant.userId}
                      complete={() => {
                        setMessage('Dataset access revoked.');
                        close();
                      }}
                    />
                  )}
                </FormDialog>
              </li>
            ))}
          </ul>
          <nav
            aria-label="Permission pages"
            className="flex flex-wrap items-center gap-3"
          >
            <Button
              variant="outline"
              disabled={page === 1 || result.isFetching}
              onClick={() => {
                setPage(page - 1);
              }}
            >
              Previous grants
            </Button>
            <span>
              Page {page} of{' '}
              {Math.max(1, result.currentData.pageInfo.totalPages)}
            </span>
            <Button
              variant="outline"
              disabled={
                !result.currentData.pageInfo.hasNextPage || result.isFetching
              }
              onClick={() => {
                setPage(page + 1);
              }}
            >
              Next grants
            </Button>
          </nav>
        </>
      )}
    </div>
  );
}
function GrantEditor({
  datasetId,
  complete,
}: {
  datasetId: string;
  complete: () => void;
}) {
  const recipientId = useId(),
    permissionId = useId();
  const [userId, setUserId] = useState(''),
    [permission, setPermission] = useState('read');
  const [q, setQ] = useState(''),
    [draft, setDraft] = useState(''),
    [page, setPage] = useState(1);
  const users = useGetUsersQuery({ page, pageSize: 10, q }),
    [grant] = useSetPermissionMutation();
  return (
    <div className="space-y-5">
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setQ(draft.trim());
          setPage(1);
        }}
      >
        <label className="min-w-0 flex-1 text-sm">
          Find recipient by email
          <input
            className={control}
            maxLength={200}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
            }}
          />
        </label>
        <Button>Find recipient</Button>
      </form>
      {users.isError ? (
        <DataFailure
          error={users.error}
          retry={() => {
            void users.refetch();
          }}
        />
      ) : !users.currentData ? (
        <DataLoading />
      ) : (
        <>
          <ActionForm
            submit="Save dataset access"
            complete={complete}
            confirmation="I confirm this dataset grant for the selected user."
            action={async () => {
              await grant({
                datasetId,
                userId: uuidParamSchema.parse(userId),
                permission: permissionSchema.parse(permission),
              }).unwrap();
            }}
          >
            <div className="space-y-1.5 text-sm">
              <label
                htmlFor={recipientId}
                className="block font-medium text-[#0b1c30] dark:text-foreground"
              >
                Recipient
              </label>
              <Select
                required
                value={userId || EMPTY_SELECT_VALUE}
                onValueChange={(value) => {
                  setUserId(value === EMPTY_SELECT_VALUE ? '' : value);
                }}
              >
                <SelectTrigger id={recipientId} aria-label="Recipient">
                  <SelectValue placeholder="Select an enabled user" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={EMPTY_SELECT_VALUE}>
                    Select an enabled user
                  </SelectItem>
                  {userId &&
                    !users.currentData.data.some((u) => u.id === userId) && (
                      <SelectItem value={userId}>
                        Selected user: {userId}
                      </SelectItem>
                    )}
                  {users.currentData.data
                    .filter((u) => u.isActive)
                    .map((u) => (
                      <SelectItem key={u.id} value={u.id}>
                        {u.email} ({u.role})
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5 text-sm">
              <label
                htmlFor={permissionId}
                className="block font-medium text-[#0b1c30] dark:text-foreground"
              >
                Permission
              </label>
              <Select
                value={permission}
                onValueChange={(value) => {
                  setPermission(value);
                }}
              >
                <SelectTrigger id={permissionId} aria-label="Permission">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {permissionSchema.options.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </ActionForm>
          {!users.currentData.data.length && <p>No matching users.</p>}
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              disabled={page === 1 || users.isFetching}
              onClick={() => {
                setPage(page - 1);
              }}
            >
              Previous recipients
            </Button>
            <span className="self-center text-sm">Page {page}</span>
            <Button
              variant="outline"
              disabled={
                !users.currentData.pageInfo.hasNextPage || users.isFetching
              }
              onClick={() => {
                setPage(page + 1);
              }}
            >
              Next recipients
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
function RevokeGrant({
  datasetId,
  userId,
  complete,
}: {
  datasetId: string;
  userId: string;
  complete: () => void;
}) {
  const [revoke] = useRevokePermissionMutation();
  return (
    <ActionForm
      submit="Confirm revoke"
      complete={complete}
      confirmation="I confirm removal of this dataset grant."
      action={async () => {
        await revoke({ datasetId, userId }).unwrap();
      }}
    />
  );
}
