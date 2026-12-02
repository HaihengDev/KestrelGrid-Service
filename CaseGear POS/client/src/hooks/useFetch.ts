import { useState, useEffect, useCallback } from 'react';
import { readAll } from "../endpoints/api.ts";

interface UseFetchResult<T> {
    data: T[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export function useFetch<T = unknown>(path: string): UseFetchResult<T> {
    const [data, setData] = useState<T[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [trigger, setTrigger] = useState<number>(0);

    const refetch: () => void = useCallback((): void => {
        setTrigger((prev: number): number => prev + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadData(): Promise<void> {
            setLoading(true);
            setError(null);

            try {
                const result: T[] = await readAll<T>(path, controller.signal);
                if (!controller.signal.aborted) {
                    setData(Array.isArray(result) ? result : []);
                }
            } catch (err: unknown) {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }
                if (!controller.signal.aborted) {
                    setError(err instanceof Error ? err.message : 'Something went wrong.');
                    setData([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        void loadData();

        return (): void => {
            controller.abort();
        };
    }, [path, trigger]);

    return {
        data,
        error,
        loading,
        refetch,
    };
}