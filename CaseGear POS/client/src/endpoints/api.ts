const apiKey: string = import.meta.env.VITE_API_KEY;

export async function readAll<T = unknown>(
     path: string,
     signal?: AbortSignal
): Promise<T[]> {
    if(!apiKey) {
        throw new Error('Api key is not found.');
    }

    const cleanBase: string = apiKey.replace(/\/+$/, '');
    const cleanPath: string = path.replace(/^\/+/, '');

    const response = await fetch(`${cleanBase}/${cleanPath}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        },
        signal,
    });

    if(!response.ok) {
        throw new Error('Failed to fetch data');
    }

    return (await response.json()) as T[];
}