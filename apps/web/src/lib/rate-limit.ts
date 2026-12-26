type RateLimitOptions = {
  /** Namespace, so that each form has its own allowance. */
  scope: string;
  ip: string;
  max: number;
  windowSeconds: number;
};

const memoryStore = new Map<string, {count: number; expiresAt: number}>();
const MAX_MEMORY_KEYS = 5000;

function checkMemory(key: string, max: number, windowSeconds: number) {
  const now = Date.now();

  if (memoryStore.size > MAX_MEMORY_KEYS) {
    for (const [storedKey, value] of memoryStore) {
      if (value.expiresAt <= now) memoryStore.delete(storedKey);
    }
  }

  const entry = memoryStore.get(key);

  if (!entry || entry.expiresAt <= now) {
    memoryStore.set(key, {count: 1, expiresAt: now + windowSeconds * 1000});
    return true;
  }

  entry.count += 1;
  return entry.count <= max;
}

async function checkKv(key: string, max: number, windowSeconds: number) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;

  if (!url || !token) return null;

  const response = await fetch(`${url}/pipeline`, {
    method: 'POST',
    headers: {Authorization: `Bearer ${token}`, 'Content-Type': 'application/json'},
    body: JSON.stringify([
      ['INCR', key],
      ['EXPIRE', key, windowSeconds, 'NX'],
    ]),
    cache: 'no-store',
    signal: AbortSignal.timeout(2000),
  });

  if (!response.ok) throw new Error(`KV responded with ${response.status}`);

  const [increment] = (await response.json()) as Array<{result?: number}>;
  return Number(increment?.result ?? 0) <= max;
}

/** Uses the shared KV store when configured and falls back to per-instance memory. */
export async function isWithinRateLimit({scope, ip, max, windowSeconds}: RateLimitOptions) {
  const key = `rate:${scope}:${ip}`;

  try {
    const result = await checkKv(key, max, windowSeconds);
    if (result !== null) return result;
  } catch (error) {
    console.error('Rate limit store unavailable, using memory:', error);
  }

  return checkMemory(key, max, windowSeconds);
}
