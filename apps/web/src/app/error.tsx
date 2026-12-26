'use client';

import {Container} from '@/components/layout/Container';

export default function ErrorPage({reset}: {error: Error; reset: () => void}) {
  return (
    <section className="flex min-h-[70vh] items-center bg-surface-light py-32 text-navy">
      <Container className="text-center">
        <h1 className="section-heading mx-auto max-w-3xl">This page could not be loaded.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-navy/70">
          Something went wrong on our side. Please try again in a moment.
        </p>
        <button type="button" onClick={reset} className="btn-primary mt-10">
          <span>Try Again</span>
        </button>
      </Container>
    </section>
  );
}
