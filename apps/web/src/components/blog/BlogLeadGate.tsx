'use client';

import Link from 'next/link';
import { ReactNode, useEffect, useState } from 'react';
import { Lock, CheckCircle2, ArrowRight, ShieldCheck, Mail, User, Phone, Sparkles } from 'lucide-react';
import { useTurnstile } from '@/hooks/useTurnstile';
import { cn } from '@/lib/utils';

const UNLOCKED_KEY = 'core_blog_unlocked';

type BlogLeadGateProps = {
  blogTitle: string;
  blogSlug: string;
  /** Opening paragraphs that everyone can read. */
  preview?: ReactNode;
  /** The rest of the article. It is always in the page, but hidden until unlocked. */
  content?: ReactNode;
  children?: ReactNode;
};

export default function BlogLeadGate({ blogTitle, blogSlug, preview, content, children }: BlogLeadGateProps) {
  const { containerRef, prepare, getToken } = useTurnstile();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(UNLOCKED_KEY) === 'true') setIsUnlocked(true);
      // Contact details used to be kept here; nothing reads them.
      localStorage.removeItem('core_lead_user');
    } catch {
      // Storage is blocked, so the form is simply shown again.
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!phone.trim() || phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }

    setSubmitting(true);

    try {
      const turnstileToken = await getToken();
      const res = await fetch('/api/blog-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          blogTitle,
          blogSlug,
          turnstileToken,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to submit details');
      }

      try {
        localStorage.setItem(UNLOCKED_KEY, 'true');
      } catch {
        // Fallback if localStorage is disabled
      }

      setIsSuccess(true);
      setTimeout(() => {
        setIsUnlocked(true);
      }, 700);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setErrorMsg(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {preview || content ? (
        <div className={cn('border border-navy/10 bg-white p-5 md:p-8', !isUnlocked && 'border-b-0')}>
          {preview}
          <div className={cn('gated-content mt-6', !isUnlocked && 'hidden')}>{content}</div>
        </div>
      ) : null}

      <div className={cn('gated-content', !isUnlocked && 'hidden')}>{children}</div>

      {isUnlocked ? null : (
        <div className="relative">
      {/* Blurred Fade-out Effect */}
      <div className="relative z-10 -mt-12 bg-gradient-to-b from-white/60 via-white/95 to-white pb-6 pt-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          <Lock className="h-3.5 w-3.5 text-primary" />
          <span>Exclusive Access Content</span>
        </div>
      </div>

      {/* Lead Capture Form Card */}
      <div className="relative z-20 overflow-hidden border border-navy/15 bg-white p-6 shadow-[0_20px_60px_rgba(13,27,42,0.09)] sm:p-8 md:p-10">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-accent">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            Unlock Full Article & Download Guides
          </h2>
          <p className="mt-3 font-sans text-sm leading-relaxed text-navy/70">
            Please enter your contact details below to get instant access to full insights, market reports, and downloadable resources.
          </p>
        </div>

        {isSuccess ? (
          <div className="mx-auto mt-6 max-w-md rounded-lg border border-accent/30 bg-accent/10 p-6 text-center text-navy">
            <CheckCircle2 className="mx-auto mb-2 h-8 w-8 text-accent" />
            <h3 className="font-heading text-lg font-bold">Access Granted!</h3>
            <p className="mt-1 text-xs text-navy/80">Unlocking article and resources...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} onFocus={prepare} className="mx-auto mt-8 max-w-md space-y-4">
            {errorMsg ? (
              <div role="alert" className="rounded border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-600">
                {errorMsg}
              </div>
            ) : null}

            <div>
              <label htmlFor="gate-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy/80">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
                <input
                  id="gate-name"
                  autoComplete="name"
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-navy/15 bg-surface-light px-3.5 py-2.5 pl-10 text-sm text-navy placeholder:text-navy/35 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="gate-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy/80">
                Business Email <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
                <input
                  id="gate-email"
                  autoComplete="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-navy/15 bg-surface-light px-3.5 py-2.5 pl-10 text-sm text-navy placeholder:text-navy/35 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="gate-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy/80">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
                <input
                  id="gate-phone"
                  autoComplete="tel"
                  type="tel"
                  required
                  placeholder="+61 400 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-navy/15 bg-surface-light px-3.5 py-2.5 pl-10 text-sm text-navy placeholder:text-navy/35 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div ref={containerRef} />

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 flex w-full items-center justify-center gap-2 bg-navy px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-navy/90 disabled:opacity-60"
            >
              <span>{submitting ? 'Submitting Details...' : 'Unlock Article & Guides'}</span>
              <ArrowRight className="h-4 w-4 text-accent" />
            </button>

            <div className="flex items-center justify-center gap-1.5 pt-2 text-[0.7rem] text-navy/50">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span>
                We respect your privacy. No spam. <Link href="/privacy" className="underline">Privacy policy</Link>
              </span>
            </div>
          </form>
        )}
      </div>
        </div>
      )}
    </>
  );
}
