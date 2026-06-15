"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "onfg:progress:v1";

type ProgressContextValue = {
  checked: Set<string>;
  ready: boolean;
  toggle: (id: string) => void;
  isChecked: (id: string) => boolean;
  countChecked: (ids: string[]) => number;
  reset: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  // Start empty so server and first client render match (no hydration mismatch).
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setChecked(new Set(JSON.parse(raw) as string[]));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: Set<string>) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(
    (id: string) => {
      setChecked((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const reset = useCallback(() => {
    setChecked(new Set());
    persist(new Set());
  }, [persist]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      checked,
      ready,
      toggle,
      isChecked: (id) => checked.has(id),
      countChecked: (ids) => ids.reduce((n, id) => n + (checked.has(id) ? 1 : 0), 0),
      reset,
    }),
    [checked, ready, toggle, reset],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
