import type { ReactElement, ReactNode } from 'react';
import Spinner from './Spinner';
import Error from './Error';

interface Props<T> {
    data: T[] | null | undefined;
    loading: boolean;
    error: string | Error | null | undefined;
    refetch: () => void;
    children: (items: T[]) => ReactNode;
    emptyMessage?: string;
}

export default function AsyncState<T>({
    data,
    loading,
    error,
    refetch,
    children,
    emptyMessage='No items in the list.'
}: Props<T>): ReactElement {
    if (loading) {
        return <Spinner />;
    }

    if (error) {
        const errorMessage =
            typeof error === 'string'
                ? error
                : error.message || 'Something went wrong. Please try again.';

        return <Error error={errorMessage} refetch={refetch} />;
    }

    if (!data || data.length === 0) {
        return <p>{emptyMessage}</p>;
    }

    return <>{children(data)}</>;
}
