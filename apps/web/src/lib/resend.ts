import type {ReactElement} from 'react';
import {Resend} from 'resend';
import {SITE} from '@/lib/constants';

export function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL);
}

type SendEmailInput = {
  to?: string;
  replyTo?: string;
  subject: string;
  react: ReactElement;
};

/** Sends to the team inbox unless `to` is given. Throws when Resend rejects the email. */
export async function sendEmail({to, replyTo, subject, react}: SendEmailInput) {
  const from = process.env.RESEND_FROM_EMAIL;

  if (!process.env.RESEND_API_KEY || !from) {
    throw new Error('Resend is not configured.');
  }

  const {error} = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from,
    to: to ?? (process.env.CONTACT_EMAIL_TO || SITE.email),
    replyTo,
    subject: subject.replace(/[\r\n]+/g, ' '),
    react,
  });

  if (error) {
    throw new Error(`Resend rejected the email: ${error.message}`);
  }
}
