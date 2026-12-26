import {NextResponse} from 'next/server';
import {
  endAdminSession,
  isAdminConfigured,
  isCorrectPasscode,
  startAdminSession,
} from '@/lib/admin-session';
import {isWithinRateLimit} from '@/lib/rate-limit';
import {getClientIp, readJsonBody} from '@/lib/security';

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {error: 'Dashboard is locked. Set ADMIN_PASSCODE (12 or more characters) in the hosting settings.'},
      {status: 503},
    );
  }

  const allowed = await isWithinRateLimit({
    scope: 'admin-login',
    ip: getClientIp(request.headers),
    max: 5,
    windowSeconds: 15 * 60,
  });

  if (!allowed) {
    return NextResponse.json(
      {error: 'Too many attempts. Please try again in 15 minutes.'},
      {status: 429},
    );
  }

  const body = (await readJsonBody(request)) as {passcode?: unknown} | null;

  if (typeof body?.passcode !== 'string' || !isCorrectPasscode(body.passcode)) {
    return NextResponse.json({error: 'Invalid passcode. Please try again.'}, {status: 401});
  }

  await startAdminSession();
  return NextResponse.json({ok: true});
}

export async function DELETE() {
  await endAdminSession();
  return NextResponse.json({ok: true});
}
