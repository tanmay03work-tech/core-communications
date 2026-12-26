import {NextResponse} from 'next/server';
import type {ZodError} from 'zod';
import {AutoReplyEmail} from '@/emails/AutoReplyEmail';
import {NotificationEmail} from '@/emails/NotificationEmail';
import {isWithinRateLimit} from '@/lib/rate-limit';
import {isResendConfigured, sendEmail} from '@/lib/resend';
import {contactSubmissionSchema, type ContactApiErrorResponse, type ContactApiResponse} from '@/lib/schema';
import {getClientIp, readJsonBody} from '@/lib/security';
import {verifyTurnstileToken} from '@/lib/turnstile';

const RATE_LIMIT_WINDOW_SECONDS = 60;
export const maxDuration = 15;

function jsonResponse(body: ContactApiResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, {status, headers});
}

function getFieldErrors(error: ZodError): ContactApiErrorResponse['errors'] {
  return error.flatten().fieldErrors as ContactApiErrorResponse['errors'];
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const allowed = await isWithinRateLimit({
    scope: 'contact',
    ip,
    max: 5,
    windowSeconds: RATE_LIMIT_WINDOW_SECONDS,
  });

  if (!allowed) {
    return jsonResponse(
      {ok: false, message: 'Too many requests. Please wait a minute before sending another message.'},
      429,
      {'Retry-After': String(RATE_LIMIT_WINDOW_SECONDS)},
    );
  }

  const submission = contactSubmissionSchema.safeParse(await readJsonBody(request));

  if (!submission.success) {
    return jsonResponse(
      {
        ok: false,
        message: 'Please correct the highlighted fields and try again.',
        errors: getFieldErrors(submission.error),
      },
      400,
    );
  }

  const {turnstileToken, ...enquiry} = submission.data;

  if (!(await verifyTurnstileToken(turnstileToken, ip))) {
    return jsonResponse(
      {ok: false, message: 'Spam protection check failed. Please try again.'},
      400,
    );
  }

  if (!isResendConfigured()) {
    console.error('Contact form: RESEND_API_KEY or RESEND_FROM_EMAIL is missing.');
    return jsonResponse(
      {ok: false, message: 'We could not send your message right now. Please email us directly instead.'},
      503,
    );
  }

  try {
    await sendEmail({
      replyTo: enquiry.email,
      subject: `New Core Communications enquiry from ${enquiry.name}`,
      react: NotificationEmail(enquiry),
    });
  } catch (error) {
    console.error('Contact email send failed:', error);
    return jsonResponse(
      {ok: false, message: 'We could not send your message right now. Please email us directly instead.'},
      500,
    );
  }

  // The enquiry has already arrived, so a failed auto-reply must not look like a failed enquiry.
  await sendEmail({
    to: enquiry.email,
    subject: 'Thanks for contacting Core Communications',
    react: AutoReplyEmail({name: enquiry.name}),
  }).catch((error) => console.error('Contact auto-reply failed:', error));

  return jsonResponse(
    {
      ok: true,
      message: 'Thanks for reaching out. We have your message and will be in touch shortly.',
    },
    200,
  );
}
