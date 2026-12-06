const baseUrl: string | undefined = import.meta.env.VITE_API_BASE_URL;
const apiKey: string | undefined = import.meta.env.VITE_API_KEY;

export class ApiError extends Error {
  readonly status: number;
  readonly data?: unknown;

  constructor(status: number, message: string, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

interface RequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

function buildUrl(base: string, path: string): string {
  const cleanBase = base.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${cleanBase}/${cleanPath}` : cleanBase;
}

async function parsePayload(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined;
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    return response.json();
  }

  const text = await response.text();
  return text || undefined;
}

async function request<TResponse>(
  path: string,
  { method, body, signal }: RequestOptions,
): Promise<TResponse> {
  if (!baseUrl) {
    throw new Error('API base URL is not configured.');
  }

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (apiKey) {
    headers['x-api-key'] = apiKey;
  }

  const response = await fetch(buildUrl(baseUrl, path), {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
  });

  const payload = await parsePayload(response);

  if (!response.ok) {
    const message =
      typeof payload === 'object' && payload !== null && 'message' in payload
        ? String((payload as { message: unknown }).message)
        : `Request failed with status ${response.status} (${response.statusText})`;

    throw new ApiError(response.status, message, payload);
  }

  return payload as TResponse;
}

export function readAll<T = unknown>(
  path: string,
  signal?: AbortSignal,
): Promise<T[]> {
  return request<T[]>(path, { method: 'GET', signal });
}

export function create<TResponse = unknown, TBody = unknown>(
  path: string,
  body: TBody,
  signal?: AbortSignal,
): Promise<TResponse> {
  return request<TResponse>(path, { method: 'POST', body, signal });
}

export function update<TResponse = unknown, TBody = unknown>(
  path: string,
  body: TBody,
  signal?: AbortSignal,
): Promise<TResponse> {
  return request<TResponse>(path, { method: 'PUT', body, signal });
}

export function remove<TResponse = unknown>(
  path: string,
  signal?: AbortSignal,
): Promise<TResponse> {
  return request<TResponse>(path, { method: 'DELETE', signal });
}
