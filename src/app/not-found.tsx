'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-bg-dark min-h-screen flex flex-col items-center justify-center text-center px-6">
      <span className="text-[10px] tracking-[0.3em] text-accent-red uppercase font-bold mb-4">
        404 ERROR
      </span>
      <h1 className="text-5xl md:text-8xl font-serif text-warm-white font-light tracking-[0.2em] mb-6">
        LOST ROUTE
      </h1>
      <p className="text-xs md:text-sm text-stone leading-relaxed font-light max-w-sm uppercase tracking-widest mb-10">
        The destination you are attempting to reach does not exist or has been relocated from our journal index.
      </p>
      
      <Link href="/" className="btn-premium btn-premium-accent">
        Return to Monterey
      </Link>
    </div>
  );
}
