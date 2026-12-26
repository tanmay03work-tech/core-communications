import Script from 'next/script';

/** Google Analytics, fetched once the page has loaded so it never competes with it. */
export default function GoogleTag({id}: {id: string}) {
  return (
    <>
      <Script id="ga-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(id)});`}
      </Script>
      <Script id="ga-script" src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`} strategy="lazyOnload" />
    </>
  );
}
