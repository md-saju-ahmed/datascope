'use client';
import { useRef, useState } from 'react';
import { useLogoutMutation } from '@/store/api/auth-api';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { authError } from './errors';

export function useSignOut() {
  const [logout] = useLogoutMutation();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const busy = useRef(false);

  async function signOut() {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    setError('');
    try {
      await logout(undefined).unwrap();
      window.location.replace('/login');
    } catch (failure) {
      if (
        typeof failure === 'object' &&
        failure !== null &&
        'status' in failure &&
        failure.status === 401
      )
        window.location.replace('/login');
      else setError(authError(failure));
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return { signOut, pending, error };
}

export function LogoutButton({ className }: { className?: string }) {
  const { signOut, pending, error } = useSignOut();
  return (
    <div className="shrink-0">
      <Button
        variant="outline"
        disabled={pending}
        onClick={() => {
          void signOut();
        }}
        className={cn(
          'min-h-9 px-2.5 py-1.5 text-xs sm:min-h-9 sm:px-3 sm:text-sm',
          className,
        )}
      >
        {pending ? 'Signing out…' : 'Sign out'}
      </Button>
      {error && (
        <p role="alert" className="mt-2 max-w-xs text-sm text-destructive">
          Sign out failed. {error}
        </p>
      )}
    </div>
  );
}
