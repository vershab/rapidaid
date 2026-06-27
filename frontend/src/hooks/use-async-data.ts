"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "@/lib/api";

interface UseAsyncDataOptions {
  showErrorToast?: boolean;
  immediate?: boolean;
}

interface UseAsyncDataResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
  refetch: () => Promise<void>;
}

export function useAsyncData<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = [],
  options: UseAsyncDataOptions = {}
): UseAsyncDataResult<T> {
  const { showErrorToast = true, immediate = true } = options;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      const message = getApiErrorMessage(err);
      setError(message);
      if (showErrorToast) toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [fetcher, showErrorToast]);

  useEffect(() => {
    if (immediate) {
      void refetch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, retryCount, immediate]);

  const retry = useCallback(() => setRetryCount((c) => c + 1), []);

  return { data, loading, error, retry, refetch };
}
