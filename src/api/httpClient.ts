export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly url: string,
  ) {
    super(`Request to ${url} failed with status ${status}`);
    this.name = 'HttpError';
  }
}

export type FetchJson = <T>(url: string) => Promise<T>;

/**
 * Creates a GET-only JSON client with an in-memory cache.
 *
 * In-flight requests are shared (two callers asking for the same url hit the network once)
 * and failed requests are evicted so they can be retried.
 */
export function createCachedFetchJson(fetchImpl: typeof fetch = (...args) => fetch(...args)): {
  fetchJson: FetchJson;
  clearCache: () => void;
} {
  const cache = new Map<string, Promise<unknown>>();

  const fetchJson: FetchJson = <T>(url: string) => {
    const cached = cache.get(url);
    if (cached) {
      return cached as Promise<T>;
    }

    const request = fetchImpl(url, { headers: { Accept: 'application/json' } }).then(
      async (response) => {
        if (!response.ok) {
          throw new HttpError(response.status, url);
        }
        return (await response.json()) as T;
      },
    );

    cache.set(url, request);
    request.catch(() => cache.delete(url));
    return request;
  };

  return { fetchJson, clearCache: () => cache.clear() };
}
