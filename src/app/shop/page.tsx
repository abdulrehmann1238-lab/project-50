'use client';

import { useState, useMemo } from 'react';
import { useApp, Product } from '@/context/AppContext';
import ProductCard from '@/components/shop/ProductCard';
import QuickViewModal from '@/components/shop/QuickViewModal';
import { Search, SlidersHorizontal, Heart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Shop() {
  const { products } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'coffee' | 'cars' | 'travel'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = [
    { label: 'All Artifacts', id: 'all' },
    { label: 'Bespoke Coffee', id: 'coffee' },
    { label: 'Automotive & Garage', id: 'cars' },
    { label: 'Travel & Utility', id: 'travel' }
  ];

  // Client side filtering & sorting logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Sort Results
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12 min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Editorial Title */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] text-stone uppercase block mb-3 font-bold">
            THE ATELIER GENERAL STORE
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-light text-warm-white tracking-wide">
            Bespoke Artifacts.
          </h1>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center border-b border-warm-white/10 pb-8 mb-12">
          {/* Categories list */}
          <div className="flex flex-wrap gap-2 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`text-[10px] md:text-xs tracking-widest uppercase py-2 px-4 border transition-all ${
                  selectedCategory === cat.id
                    ? 'border-warm-white bg-warm-white text-dark'
                    : 'border-warm-white/10 text-stone hover:text-warm-white hover:border-warm-white/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input & Sort options */}
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            {/* Search */}
            <div className="relative w-full sm:w-60">
              <input
                type="text"
                placeholder="SEARCH STORE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-graphite/40 border border-warm-white/10 py-2 pl-9 pr-4 text-xs text-warm-white focus:outline-none focus:border-warm-white transition-colors tracking-widest font-sans"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone" />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-graphite/40 border border-warm-white/10 py-2 px-3 text-xs text-warm-white focus:outline-none focus:border-warm-white transition-colors tracking-widest font-sans uppercase rounded-none cursor-pointer"
            >
              <option value="default">SORT BY: DEFAULT</option>
              <option value="price-asc">PRICE: LOW TO HIGH</option>
              <option value="price-desc">PRICE: HIGH TO LOW</option>
              <option value="rating">POPULARITY</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length === 0 ? (
            <motion.div
              className="py-24 text-center flex flex-col items-center gap-4 border border-dashed border-warm-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ShoppingBag className="w-8 h-8 text-charcoal" />
              <p className="text-sm text-stone font-light tracking-wide">
                No items match your search filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setSortBy('default');
                }}
                className="text-xs uppercase tracking-widest text-warm-white hover:underline mt-2"
              >
                Clear All Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              layout
            >
              {filteredProducts.map((prod) => (
                <motion.div
                  key={prod.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductCard
                    product={prod}
                    onQuickView={(p) => setSelectedProduct(p)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
