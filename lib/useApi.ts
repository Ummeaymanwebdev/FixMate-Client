"use client";
import { useCallback, useEffect, useState } from "react";
import { call } from "./api";

// loads a protected endpoint; gives data / loading / error / reload
export function useApi<T = any>(path: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    if (!path) return;
    setLoading(true);
    try {
      setData(await call(path));
      setError("");
    } catch (e: unknown) {
  setError(
    e instanceof Error ? e.message : "Failed to load data"
  );
} finally {
      setLoading(false);
    }
  }, [path]);
  useEffect(() => {
    load();
  }, [load]);
  return { data, loading, error, reload: load };
}
