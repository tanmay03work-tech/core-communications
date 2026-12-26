const isProduction = process.env.NODE_ENV === 'production';

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  // Pages are served statically, so Next.js cannot attach a per-request nonce to its inline scripts.
  `script-src 'self' 'unsafe-inline'${isProduction ? '' : " 'unsafe-eval'"} https://challenges.cloudflare.com https://static.cloudflareinsights.com https://www.googletagmanager.com https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  `connect-src 'self'${isProduction ? '' : ' ws:'} https://challenges.cloudflare.com https://cloudflareinsights.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://va.vercel-scripts.com https://vitals.vercel-insights.com`,
  'frame-src https://challenges.cloudflare.com',
  ...(isProduction ? ['upgrade-insecure-requests'] : []),
].join('; ');

const securityHeaders = [
  {key: 'Content-Security-Policy', value: contentSecurityPolicy},
  {key: 'Strict-Transport-Security', value: 'max-age=31536000'},
  {key: 'X-Content-Type-Options', value: 'nosniff'},
  {key: 'X-Frame-Options', value: 'DENY'},
  {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
  {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()'},
  {key: 'Cross-Origin-Opener-Policy', value: 'same-origin'},
];

// Several megabytes each, these were replaced by the small files in /brand.
const retiredLogos = [
  'core_logo_clean.svg',
  'core_logo_final.svg',
  'core_logo_final.png',
  'core_communication_nobg.svg',
  'logo_final.svg',
  'logo.png',
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [{protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/images/**'}],
  },
  compiler: isProduction ? {removeConsole: {exclude: ['error', 'warn']}} : {},
  experimental: {
    optimizePackageImports: ['framer-motion'],
  },
  outputFileTracingIncludes: {
    '/og': ['./src/assets/fonts/*.ttf', './src/app/icon.png'],
  },
  async headers() {
    return [
      {source: '/:path*', headers: securityHeaders},
      {
        source: '/:folder(brand|images)/:path*',
        headers: [{key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000'}],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{type: 'host', value: 'corecommunication.biz'}],
        destination: 'https://www.corecommunication.biz/:path*',
        permanent: true,
      },
      ...retiredLogos.map((file) => ({
        source: `/${file}`,
        destination: '/brand/logo-512.png',
        permanent: true,
      })),
      {source: '/api/og', destination: '/og', permanent: true},
      {source: '/blog', destination: '/blogs', permanent: true},
      {source: '/blog/:slug*', destination: '/blogs/:slug*', permanent: true},
      {source: '/case-study/:slug*', destination: '/work/:slug*', permanent: true},
      {source: '/case-studies/:slug*', destination: '/work/:slug*', permanent: true},
      {source: '/case-studies', destination: '/work', permanent: true},
      {source: '/service/:slug*', destination: '/#services', permanent: false},
      {source: '/services/:slug*', destination: '/#services', permanent: false},
      {source: '/about', destination: '/#about', permanent: false},
      {source: '/sectors', destination: '/#sectors', permanent: false},
      {source: '/team', destination: '/#team', permanent: false},
    ];
  },
};

export default nextConfig;
