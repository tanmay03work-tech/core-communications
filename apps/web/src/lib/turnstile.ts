/** Verifies a Cloudflare Turnstile token. Passes when Turnstile is not configured. */
export async function verifyTurnstileToken(token: string, ip: string) {
  const secret = process.env.CLOUDFLARE_TURNSTILE_SECRET;

  if (!secret) return true;
  if (!token) return false;

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({secret, response: token, remoteip: ip}),
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) return false;

    const result = (await response.json()) as {success?: boolean};
    return result.success === true;
  } catch (error) {
    console.error('Turnstile verification failed:', error);
    return false;
  }
}
