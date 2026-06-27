'use client';

export default function TermsOfService() {
  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[800px] mx-auto font-light text-stone leading-relaxed text-sm">
        <h1 className="text-3xl font-serif text-warm-white font-light tracking-wide mb-8">
          Terms of Service
        </h1>
        <p className="mb-6 font-semibold uppercase tracking-widest text-[10px] text-stone">
          LAST MODIFIED: JUNE 27, 2026
        </p>

        <div className="space-y-6">
          <p>
            By exploring the Atelier site or purchasing demo assets, you agree to these baseline rules.
          </p>

          <h2 className="text-lg font-serif text-warm-white font-medium mt-8 mb-2">1. Site Demonstrations</h2>
          <p>
            This website is a frontend styling demonstration representing a luxury lifestyle agency catalog. No real products, coffee allocations, vintage cars, or Patagonia expeditions are actively sold through this storefront.
          </p>

          <h2 className="text-lg font-serif text-warm-white font-medium mt-8 mb-2">2. Client Usage</h2>
          <p>
            All layout mock data, descriptions, and visual photographs are for preview representation only. Sourced assets belong to their respective copyright holders.
          </p>

          <h2 className="text-lg font-serif text-warm-white font-medium mt-8 mb-2">3. Intellectual Property</h2>
          <p>
            The Atelier mark, catalog editorial layouts, and design components are the intellectual property of Atelier Studio.
          </p>
        </div>
      </div>
    </div>
  );
}
