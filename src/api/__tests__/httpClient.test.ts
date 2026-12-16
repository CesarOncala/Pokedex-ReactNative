import { mockFetch } from '../../test/fixtures';
import { createCachedFetchJson, HttpError } from '../httpClient';

describe('createCachedFetchJson', () => {
  it('parses JSON responses', async () => {
    const fetchImpl = mockFetch({ 'https://api.test/a': { value: 1 } });
    const { fetchJson } = createCachedFetchJson(fetchImpl);

    await expect(fetchJson('https://api.test/a')).resolves.toEqual({ value: 1 });
  });

  it('caches responses and shares in-flight requests', async () => {
    const fetchImpl = mockFetch({ 'https://api.test/a': { value: 1 } });
    const { fetchJson } = createCachedFetchJson(fetchImpl);

    await Promise.all([fetchJson('https://api.test/a'), fetchJson('https://api.test/a')]);
    await fetchJson('https://api.test/a');

    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it('rejects with HttpError and does not cache failures', async () => {
    const fetchImpl = mockFetch({});
    const { fetchJson } = createCachedFetchJson(fetchImpl);

    const error = await fetchJson('https://api.test/missing').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(HttpError);
    expect(error).toMatchObject({ status: 404, url: 'https://api.test/missing' });

    await fetchJson('https://api.test/missing').catch(() => undefined);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it('can be cleared', async () => {
    const fetchImpl = mockFetch({ 'https://api.test/a': {} });
    const { fetchJson, clearCache } = createCachedFetchJson(fetchImpl);

    await fetchJson('https://api.test/a');
    clearCache();
    await fetchJson('https://api.test/a');

    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });
});
