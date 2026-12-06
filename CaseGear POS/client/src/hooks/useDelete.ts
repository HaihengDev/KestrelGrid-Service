import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError, remove } from '../endpoints/api';

export interface UseDeleteResult<TResponse> {
    mutate: (resourceId?: string) => Promise<boolean>;
    data: TResponse | undefined;
    error: ApiError | Error | null;
    isPending: boolean;
    isError: boolean;
    isSuccess: boolean;
    reset: () => void;
}

export function useDelete<TResponse = unknown>(
    path: string,
): UseDeleteResult<TResponse> {
    const [data, setData] = useState<TResponse | undefined>(undefined);
    const [error, setError] = useState<ApiError | Error | null>(null);
    const [isPending, setIsPending] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const abortControllerRef = useRef<AbortController | null>(null);
    const mountedRef = useRef(true);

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
        setIsSuccess(false);
    }, []);

    const mutate = useCallback(async (
        resourceId?: string,
    ): Promise<boolean> => {
        abortControllerRef.current?.abort();
        const controller = new AbortController();
        abortControllerRef.current = controller;
        const cleanPath = path.replace(/\/+$/, '');
        const requestPath = resourceId === undefined
            ? cleanPath
            : `${cleanPath}/${encodeURIComponent(resourceId)}`;

        setIsPending(true);
        setError(null);
        setIsSuccess(false);

        try {
            const result = await remove<TResponse>(requestPath, controller.signal);
            if (!mountedRef.current || controller.signal.aborted) return false;
            setData(result);
            setIsSuccess(true);
            setIsPending(false);
            return true;
        } catch (err) {
            if (!mountedRef.current || controller.signal.aborted) return false;
            setError(err instanceof Error ? err : new Error('Failed to delete data.'));
            setIsPending(false);
            return false;
        }
    }, [path]);

    return {
        mutate,
        data,
        error,
        isPending,
        isError: error !== null,
        isSuccess,
        reset,
    };
}
