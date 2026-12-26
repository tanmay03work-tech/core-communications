import Image from 'next/image';
import Link from 'next/link';

export default function BrandLockup() {
  return (
    <Link href="/" aria-label="Core Communications Home" className="inline-flex flex-col items-start gap-4 no-underline">
      <span className="inline-flex items-center gap-3">
        <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-full">
          <Image src="/brand/logo-mark.webp" alt="" fill sizes="56px" loading="eager" className="object-contain" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[1.08rem] font-bold uppercase leading-none tracking-[0.34em] text-white">CORE</span>
          <span className="mt-1 text-[0.68rem] font-bold uppercase leading-none tracking-[0.28em] text-white/86">
            COMMUNICATIONS
          </span>
        </span>
      </span>
      <span className="inline-flex w-fit rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 text-[0.58rem] uppercase tracking-[0.24em] text-accent">
        APAC Tech Communications
      </span>
    </Link>
  );
}
