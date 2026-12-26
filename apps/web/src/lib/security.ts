import {createHash, timingSafeEqual} from 'node:crypto';

/** Constant-time string comparison that does not reveal the length of either value. */
export function safeEqual(a: string, b: string) {
  const hashA = createHash('sha256').update(a).digest();
  const hashB = createHash('sha256').update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

export function getClientIp(headers: Headers) {
  return (
    headers.get('cf-connecting-ip') ??
    headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    headers.get('x-real-ip') ??
    'unknown'
  );
}

const MAX_BODY_BYTES = 32 * 1024;

/** Reads a JSON body, returning null when it is malformed or unreasonably large. */
export async function readJsonBody(request: Request): Promise<unknown | null> {
  try {
    const text = await request.text();
    return text.length > MAX_BODY_BYTES ? null : (JSON.parse(text) as unknown);
  } catch {
    return null;
  }
}
