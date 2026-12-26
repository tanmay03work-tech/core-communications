import {NextResponse} from 'next/server';
import {z} from 'zod';
import {LeadNotificationEmail} from '@/emails/LeadNotificationEmail';
import {leadSchema, saveLead} from '@/lib/leads';
import {isWithinRateLimit} from '@/lib/rate-limit';
import {sendEmail} from '@/lib/resend';
import {getClientIp, readJsonBody} from '@/lib/security';
import {verifyTurnstileToken} from '@/lib/turnstile';

const submissionSchema = leadSchema.extend({
  turnstileToken: z.string().max(4096).optional().default(''),
});

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);

  if (!(await isWithinRateLimit({scope: 'blog-lead', ip, max: 5, windowSeconds: 600}))) {
    return NextResponse.json(
      {error: 'Too many requests. Please try again in a few minutes.'},
      {status: 429},
    );
  }

  const parsed = submissionSchema.safeParse(await readJsonBody(request));

  if (!parsed.success) {
    return NextResponse.json(
      {error: parsed.error.issues[0]?.message ?? 'Invalid input data'},
      {status: 400},
    );
  }

  const {turnstileToken, ...lead} = parsed.data;

  if (!(await verifyTurnstileToken(turnstileToken, ip))) {
    return NextResponse.json(
      {error: 'Spam protection check failed. Please try again.'},
      {status: 400},
    );
  }

  const [stored, emailed] = await Promise.allSettled([
    saveLead(lead),
    sendEmail({
      replyTo: lead.email,
      subject: `New blog lead: ${lead.name}`,
      react: LeadNotificationEmail(lead),
    }),
  ]);

  if (stored.status === 'rejected') console.error('Saving lead failed:', stored.reason);
  if (emailed.status === 'rejected') console.error('Lead email failed:', emailed.reason);

  const isStored = stored.status === 'fulfilled' && stored.value;

  if (!isStored && emailed.status === 'rejected') {
    return NextResponse.json(
      {error: 'We could not save your details right now. Please try again later.'},
      {status: 503},
    );
  }

  return NextResponse.json({success: true});
}
