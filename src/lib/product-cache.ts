// src/lib/product-cache.ts
// Small in-memory cache for Shopify Storefront reads. Product pages render per request,
// so without this every crawler visit calls Shopify; a slow moment there returned an error
// page marked noindex. This keeps pages fast, and serves the last good copy (up to a day old)
// if Shopify errors, instead of failing.

type Entry = { at: number; value: unknown };
const store = new Map<string, Entry>();

const STALE_LIMIT_MS = 24 * 60 * 60 * 1000;

export async function cachedRead<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const hit = store.get(key);
  if (hit && now - hit.at < ttlMs) return hit.value as T;
  try {
    const value = await load();
    store.set(key, { at: now, value });
    return value;
  } catch (err) {
    if (hit && now - hit.at < STALE_LIMIT_MS) return hit.value as T;
    throw err;
  }
}
