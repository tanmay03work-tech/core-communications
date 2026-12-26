import type {Metadata, Viewport} from 'next';
import {LazyMotion, domAnimation} from 'framer-motion';
import {Analytics} from '@vercel/analytics/next';
import {SpeedInsights} from '@vercel/speed-insights/next';
import './globals.css';
import {fontVariables} from '@/app/fonts';
import GoogleTag from '@/components/analytics/GoogleTag';
import ClientEffects from '@/components/layout/ClientEffects';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import PageTransition from '@/components/layout/PageTransition';
import StructuredData from '@/components/seo/StructuredData';
import {getSiteUrl, getSiteVerificationMetadata} from '@/lib/metadata';
import {siteStructuredData} from '@/lib/structured-data';

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    template: '%s | Core Communications',
    default: 'Core Communications',
  },
  verification: getSiteVerificationMetadata(),
};

export const viewport: Viewport = {
  themeColor: '#0D1B2A',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={fontVariables}>
      {/* Browser extensions add attributes to <body> before React loads; that is not a mismatch of ours. */}
      <body suppressHydrationWarning className="flex min-h-screen flex-col bg-navy text-white">
        <a
          href="#content"
          className="sr-only z-[200] bg-accent px-5 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <StructuredData data={siteStructuredData()} />
        <LazyMotion features={domAnimation} strict>
          <ClientEffects />
          <Navbar />
          <PageTransition>
            <main id="content" className="flex-1">
              {children}
            </main>
          </PageTransition>
          <Footer />
        </LazyMotion>
        <Analytics />
        <SpeedInsights />
        {gaMeasurementId ? <GoogleTag id={gaMeasurementId} /> : null}
      </body>
    </html>
  );
}
