import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, create } from '../endpoints/api';

export interface UseCreateResult<TResponse, TBody> {
    mutate: (body: TBody) => Promise<TResponse | undefined>;
    data: TResponse | undefined;
    error: ApiError | Error | null;
    isPending: boolean;
    isError: boolean;
    isSuccess: boolean;
    reset: () => void;
}

export function useCreate<TResponse = unknown, TBody = unknown>(
    path: string,
): UseCreateResult<TResponse, TBody> {
    const [data, setData] = useState<TResponse | undefined>(undefined);
    const [error, setError] = useState<ApiError | Error | null>(null);
    const [isPending, setIsPending] = useState<boolean>(false);

    const abortControllerRef = useRef<AbortController | null>(null);
    const mountedRef = useRef<boolean>(true);

    useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
            abortControllerRef.current?.abort();
        };
    }, []);

    const reset = useCallback(() => {
        abortControllerRef.current?.abort();
        setData(undefined);
        setError(null);
        setIsPending(false);
    }, []);

    const mutate = useCallback(
        async (body: TBody): Promise<TResponse | undefined> => {
            abortControllerRef.current?.abort();
            const controller = new AbortController();
            abortControllerRef.current = controller;

            setIsPending(true);
            setError(null);

            try {
                const result = await create<TResponse, TBody>(
                    path,
                    body,
                    controller.signal,
                );

                if (!mountedRef.current || controller.signal.aborted) {
                    return undefined;
                }

                setData(result);
                setIsPending(false);
                return result;
            } catch (err) {
                if (!mountedRef.current || controller.signal.aborted) {
                    return undefined;
                }

                const normalizedError =
                    err instanceof Error
                        ? err
                        : new Error('Failed to create data.');

                setError(normalizedError);
                setIsPending(false);
                return undefined;
            }
        },
        [path],
    );

    return {
        mutate,
        data,
        error,
        isPending,
        isError: error !== null,
        isSuccess: data !== undefined && error === null && !isPending,
        reset,
    };
}
