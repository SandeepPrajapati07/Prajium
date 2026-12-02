/**
 * Small fixed-window rate limiter.
 * In-memory, so it protects a single server instance. On serverless or
 * multi-instance hosting swap this for a shared store (e.g. Upstash Redis).
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return function check(key: string, now = Date.now()) {
    const entry = hits.get(key);
    if (!entry || now >= entry.resetAt) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      if (hits.size > 5000) {
        for (const [k, v] of hits) if (now >= v.resetAt) hits.delete(k);
      }
      return { ok: true, remaining: limit - 1, retryAfter: 0 };
    }
    if (entry.count >= limit) {
      return { ok: false, remaining: 0, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
    }
    entry.count++;
    return { ok: true, remaining: limit - entry.count, retryAfter: 0 };
  };
}
