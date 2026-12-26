import {createHash, createHmac} from 'node:crypto';
import {cookies} from 'next/headers';
import {safeEqual} from '@/lib/security';

const COOKIE_NAME = 'core_admin_session';
const SESSION_SECONDS = 8 * 60 * 60;
const MIN_PASSCODE_LENGTH = 12;

/**
 * There is deliberately no default. A missing or short passcode keeps the dashboard closed,
 * because an earlier default was published in the repository.
 */
function getPasscode() {
  const passcode = process.env.ADMIN_PASSCODE?.trim() ?? '';
  return passcode.length >= MIN_PASSCODE_LENGTH ? passcode : null;
}

export function isAdminConfigured() {
  return getPasscode() !== null;
}

export function isCorrectPasscode(input: string) {
  const passcode = getPasscode();
  return passcode !== null && safeEqual(input.trim(), passcode);
}

function sign(expiresAt: string, passcode: string) {
  const key = createHash('sha256').update(`core-admin-session:${passcode}`).digest();
  return createHmac('sha256', key).update(expiresAt).digest('base64url');
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/api/admin',
} as const;

export async function startAdminSession() {
  const passcode = getPasscode();
  if (!passcode) throw new Error('ADMIN_PASSCODE is not configured.');

  const expiresAt = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE_NAME, `${expiresAt}.${sign(expiresAt, passcode)}`, {
    ...cookieOptions,
    maxAge: SESSION_SECONDS,
  });
}

export async function endAdminSession() {
  (await cookies()).set(COOKIE_NAME, '', {...cookieOptions, maxAge: 0});
}

export async function hasAdminSession() {
  const passcode = getPasscode();
  const [expiresAt, signature] = (await cookies()).get(COOKIE_NAME)?.value.split('.') ?? [];

  if (!passcode || !expiresAt || !signature) return false;
  if (!safeEqual(signature, sign(expiresAt, passcode))) return false;

  return Number(expiresAt) > Date.now();
}
