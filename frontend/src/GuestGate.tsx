import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { signup } from './api';

/**
 * Demo mode: nobody signs up. The first time someone opens the app we quietly
 * create a throwaway account for them and keep it in this browser, so they land
 * straight in the workspace with their own empty space.
 */

const hasSession = () =>
  Boolean(localStorage.getItem('access_token') && localStorage.getItem('user_id'));

const randomId = () => {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
};

export default function GuestGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(hasSession);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (ready) return;
    let cancelled = false;
    (async () => {
      try {
        const id = randomId();
        const res = await signup({
          email: `guest_${id}@demo.local`,
          password: randomId() + randomId(),
          name: 'Guest',
        });
        if (cancelled) return;
        localStorage.setItem('user_id', res.user_id);
        localStorage.setItem('user_name', res.name || 'Guest');
        setReady(true);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ready, attempt]);

  if (ready) return <>{children}</>;

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        background: '#f2f2f2',
        color: '#111111',
        fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
        padding: 24,
        textAlign: 'center',
      }}
    >
      {error ? (
        <>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Could not start a session</div>
          <div style={{ fontSize: 14, color: '#5f5f5f', maxWidth: 420 }}>{error}</div>
          <button
            onClick={() => {
              setError(null);
              setAttempt((n) => n + 1);
            }}
            style={{
              marginTop: 8,
              padding: '10px 22px',
              borderRadius: 10,
              border: 'none',
              background: '#111111',
              color: '#f2f2f2',
              fontSize: 15,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </>
      ) : (
        <div style={{ fontSize: 16, color: '#5f5f5f' }}>Setting things up…</div>
      )}
    </div>
  );
}
