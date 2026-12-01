// src/lib/product-cache.ts
// Small in-memory cache for Shopify Storefront reads. Product pages render per request,
// so without this every crawler visit calls Shopify; a slow moment there returned an error
// page marked noindex. This keeps pages fast, and serves the last good copy (up to a day old)
// if Shopify errors, instead of failing.

type Entry = { at: number; value: unknown };
const store = new Map<string, Entry>();

const STALE_LIMIT_MS = 24 * 60 * 60 * 1000;
// Hard cap so the cache can never grow without bound; the oldest entry goes first.
const MAX_ENTRIES = 100;

export async function cachedRead<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const hit = store.get(key);
  if (hit && now - hit.at < ttlMs) return hit.value as T;
  try {
    const value = await load();
    store.delete(key);
    store.set(key, { at: now, value });
    while (store.size > MAX_ENTRIES) {
      const oldest = store.keys().next().value;
      if (oldest === undefined) break;
      store.delete(oldest);
    }
    return value;
  } catch (err) {
    if (hit && now - hit.at < STALE_LIMIT_MS) return hit.value as T;
    throw err;
  }
}
