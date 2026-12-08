"use client";
import { useCallback, useEffect, useState } from "react";

// Keeps state in React and mirrors it to localStorage so data survives refresh.
export function useStore<T>(key: string, seed: T): [T, (v: T) => void, boolean] {
  const [value, setValue] = useState<T>(seed);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const s = localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (s) setValue(JSON.parse(s));
    } catch {}
    setReady(true);
  }, [key]);
  const set = useCallback((n: T) => {
    setValue(n);
    try { localStorage.setItem(key, JSON.stringify(n)); } catch {}
  }, [key]);
  return [value, set, ready];
}
export const uid = () => Math.random().toString(36).slice(2, 9);
export const today = () => new Date().toISOString().slice(0, 10);
