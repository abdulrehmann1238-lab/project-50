'use client';

import { useState, useMemo } from 'react';
import { useApp, Product } from '@/context/AppContext';
import { Search as SearchIcon, ArrowRight, Eye, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import QuickViewModal from '@/components/shop/QuickViewModal';

export default function SearchPage() {
  const { products } = useApp();
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Hardcoded editorial pages to include in the search
  const editorialPages = [
    { title: 'Coffee Brews & Science', desc: 'Brewing recipes, roasting philosophy, and single-origin micro-lots.', path: '/coffee' },
    { title: 'Automotive Garage', desc: 'Air-cooled vintage Porsche restorations, mechanical logs, and specifications.', path: '/cars' },
    { title: 'Bespoke Expeditions', desc: 'Slow travel road trip itineraries across Patagonia and Scotland.', path: '/travel' },
    { title: 'Get To Know Us', desc: 'The history of Atelier, our Monterey hangar, and team profiles.', path: '/about' },
    { title: 'Partners Alliance', desc: 'Collaborative projects with Porsche Classic, Leica Camera, and Hario.', path: '/partners' },
    { title: 'Work With Us', desc: 'Media kit, audience metrics, charts, and brand partnerships.', path: '/work' },
    { title: 'Contact Inquiries', desc: 'Bespoke contact forms, Monterey studio addresses, and phone numbers.', path: '/contact' },
  ];

  // Hardcoded journal logs to search
  const journalLogs = [
    { title: 'Restoring the 1968 911L: A Quest for Originality', desc: 'Air-cooled chassis restoration log.', path: '/cars' },
    { title: 'The Slow Guide to Norway’s Atlantic Coast Road', desc: 'Backcountry mountain routes travel essay.', path: '/travel' },
    { title: 'Why Elevation and Soil Composition Define Yirgacheffe Coffee', desc: 'Acidity, sweetness, and elevation analysis.', path: '/coffee' },
  ];

  // Search Results Filtering
  const results = useMemo(() => {
    if (!query || query.length < 2) return { products: [], pages: [], journal: [] };
    const q = query.toLowerCase();

    const matchedProducts = products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );

    const matchedPages = editorialPages.filter(
      (p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    );

    const matchedJournal = journalLogs.filter(
      (j) => j.title.toLowerCase().includes(q) || j.desc.toLowerCase().includes(q)
    );

    return {
      products: matchedProducts,
      pages: matchedPages,
      journal: matchedJournal,
    };
  }, [query, products]);

  const hasResults = results.products.length > 0 || results.pages.length > 0 || results.journal.length > 0;

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12 min-h-screen">
      <div className="max-w-[1000px] mx-auto">
        
        {/* Large Search Box */}
        <div className="relative border-b border-warm-white/10 pb-4 mb-16">
          <input
            type="text"
            autoFocus
            placeholder="TYPE TO SEARCH..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-3xl md:text-5xl font-serif text-warm-white focus:outline-none placeholder:text-stone/20 tracking-wider font-light py-2"
          />
          <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 text-stone/40" />
        </div>

        {/* Results Block */}
        {query.length >= 2 ? (
          !hasResults ? (
            <div className="py-12 text-center text-stone text-sm font-light">
              No matching records found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              
              {/* Column 1: Store Products */}
              <div className="flex flex-col gap-6">
                <h3 className="text-[10px] tracking-widest text-stone uppercase font-bold border-b border-warm-white/5 pb-2">
                  Store Products ({results.products.length})
                </h3>
                <div className="flex flex-col gap-4">
                  {results.products.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-4 bg-graphite border border-warm-white/5 flex gap-3 items-center justify-between"
                    >
                      <div className="flex gap-3 items-center truncate">
                        <div className="w-10 h-10 bg-charcoal overflow-hidden flex-shrink-0">
                          <img src={prod.image} alt={prod.name} className="w-full h-full object-cover grayscale" />
                        </div>
                        <div className="truncate">
                          <span className="text-xs text-warm-white font-medium block truncate hover:underline">
                            <Link href={`/shop/product/${prod.id}`}>{prod.name}</Link>
                          </span>
                          <span className="text-[10px] font-mono text-stone">${prod.price}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedProduct(prod)}
                        className="text-stone hover:text-warm-white p-2"
                        title="Quick View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Column 2: Editorial Pages */}
              <div className="flex flex-col gap-6">
                <h3 className="text-[10px] tracking-widest text-stone uppercase font-bold border-b border-warm-white/5 pb-2">
                  Editorial Pages ({results.pages.length})
                </h3>
                <div className="flex flex-col gap-4">
                  {results.pages.map((p, idx) => (
                    <Link
                      key={idx}
                      href={p.path}
                      className="p-4 bg-graphite/40 border border-transparent hover:border-warm-white/10 hover:bg-graphite/60 flex flex-col gap-1 transition-all duration-300"
                    >
                      <span className="text-xs text-warm-white font-medium hover:underline flex items-center gap-1">
                        {p.title} <ArrowRight className="w-3 h-3" />
                      </span>
                      <p className="text-[10px] text-stone font-light leading-relaxed truncate">{p.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Column 3: Journal Articles */}
              <div className="flex flex-col gap-6">
                <h3 className="text-[10px] tracking-widest text-stone uppercase font-bold border-b border-warm-white/5 pb-2">
                  Journal Articles ({results.journal.length})
                </h3>
                <div className="flex flex-col gap-4">
                  {results.journal.map((j, idx) => (
                    <Link
                      key={idx}
                      href={j.path}
                      className="p-4 bg-graphite/40 border border-transparent hover:border-warm-white/10 hover:bg-graphite/60 flex flex-col gap-1 transition-all duration-300"
                    >
                      <span className="text-xs text-warm-white font-medium hover:underline flex items-center gap-1">
                        {j.title} <ArrowRight className="w-3 h-3" />
                      </span>
                      <p className="text-[10px] text-stone font-light leading-relaxed truncate">{j.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

            </div>
          )
        ) : (
          <div className="py-12 text-center text-stone text-xs font-light leading-relaxed select-none">
            Start typing to explore products, restorations, itineraries, or stories.
          </div>
        )}

      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
