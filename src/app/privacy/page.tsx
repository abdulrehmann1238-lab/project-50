'use client';

export default function PrivacyPolicy() {
  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[800px] mx-auto font-light text-stone leading-relaxed text-sm">
        <h1 className="text-3xl font-serif text-warm-white font-light tracking-wide mb-8">
          Privacy Policy
        </h1>
        <p className="mb-6 font-semibold uppercase tracking-widest text-[10px] text-stone">
          LAST MODIFIED: JUNE 27, 2026
        </p>

        <div className="space-y-6">
          <p>
            At Atelier Lifestyle Co., we value the privacy of our clients and site guests. This document details how we collect, store, and utilize data provided during store checkout, inquiries, and news subscriptions.
          </p>

          <h2 className="text-lg font-serif text-warm-white font-medium mt-8 mb-2">1. Data Capture</h2>
          <p>
            We collect names, shipping details, and billing details solely to process demo transactions. Since this is a client demonstration website, all card details are simulated and are not stored in live databases.
          </p>

          <h2 className="text-lg font-serif text-warm-white font-medium mt-8 mb-2">2. Cookies</h2>
          <p>
            We use browser localStorage to keep shopping bags, wishlists, order histories, and dashboard settings active during your browser session. No tracking cookies are distributed to third-party ad networks.
          </p>

          <h2 className="text-lg font-serif text-warm-white font-medium mt-8 mb-2">3. Policy Amendments</h2>
          <p>
            We reserve the right to amend these guidelines to reflect changes in our local workshops or publishing schedules.
          </p>
        </div>
      </div>
    </div>
  );
}
