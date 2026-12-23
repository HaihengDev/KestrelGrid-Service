import { useCallback, useEffect, useState } from 'react';
import { ApiError, readAll } from '../endpoints/api';

export interface UseFetchResult<T> {
    data: T[];
    error: ApiError | Error | null;
    loading: boolean;
    isError: boolean;
    refetch: () => void;
}

function isAbortError(err: unknown, signal: AbortSignal): boolean {
    if (signal.aborted) {
        return true;
    }
    return err instanceof DOMException && err.name === 'AbortError';
}

export function useFetch<T = unknown>(path: string): UseFetchResult<T> {
    const [data, setData] = useState<T[]>([]);
    const [error, setError] = useState<ApiError | Error | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [trigger, setTrigger] = useState<number>(0);

    const refetch = useCallback((): void => {
        setTrigger((prev: number): number => prev + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadData(): Promise<void> {
            setLoading(true);
            setError(null);

            try {
                const result = await readAll<T>(path, controller.signal);

                if (controller.signal.aborted) {
                    return;
                }

                setData(Array.isArray(result) ? result : []);
                setLoading(false);
            } catch (err: unknown) {
                if (isAbortError(err, controller.signal)) {
                    return;
                }

                const normalizedError =
                    err instanceof Error
                        ? err
                        : new Error('Failed to fetch data.');

                setError(normalizedError);
                setData([]);
                setLoading(false);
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
        isError: error !== null,
        refetch,
    };
}
