'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp, Product } from '@/context/AppContext';
import { Heart, ShoppingBag, Star, ArrowLeft, ArrowRight, ShieldCheck, ChevronRight } from 'lucide-react';
import ProductCard from '@/components/shop/ProductCard';
import QuickViewModal from '@/components/shop/QuickViewModal';
import { useRouter as useNextRouter } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useNextRouter();
  const { products, addToCart, wishlist, toggleWishlist } = useApp();
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedQuickView, setSelectedQuickView] = useState<Product | null>(null);

  useEffect(() => {
    const found = products.find((p) => p.id === params.id);
    if (found) {
      setProduct(found);
      setActiveImage(0);
      setQuantity(1);
    }
  }, [params.id, products]);

  if (!product) {
    return (
      <div className="bg-bg-dark pt-32 pb-24 text-center text-warm-white">
        <p className="text-sm font-light text-stone tracking-wide">Loading product details...</p>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-stone text-[10px] uppercase tracking-widest mb-10 select-none">
          <button onClick={() => router.push('/shop')} className="hover:text-warm-white">Storefront</button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-stone">{product.category}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-warm-white font-medium">{product.name}</span>
        </div>

        {/* Main Details Section */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-24">
          
          {/* Gallery Block */}
          <div className="w-full lg:w-3/5 flex flex-col gap-4">
            <div className="aspect-[4/3] bg-charcoal overflow-hidden relative">
              <img
                src={product.gallery[activeImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover grayscale hover:scale-103 transition-transform duration-700"
              />
            </div>
            
            {product.gallery.length > 1 && (
              <div className="flex gap-4">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-20 h-20 bg-charcoal border overflow-hidden transition-all ${
                      activeImage === idx ? 'border-warm-white scale-102' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover grayscale" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Checkout Box */}
          <div className="w-full lg:w-2/5 flex flex-col justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-2">
                {product.category}
              </span>
              
              <h1 className="text-3xl lg:text-4xl font-serif text-warm-white font-light tracking-wide mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-1.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating) ? 'text-warm-white fill-warm-white' : 'text-stone/30'
                    }`}
                  />
                ))}
                <span className="text-xs text-stone font-light ml-2 font-mono">({product.reviews.length} reviews)</span>
              </div>

              <span className="text-2xl font-light text-warm-white font-mono mb-8 block tabular-nums">
                ${product.price}
              </span>

              <p className="text-sm text-stone leading-relaxed font-light mb-8">
                {product.details}
              </p>

              {/* Specifications */}
              <div className="border-t border-warm-white/10 py-6 mb-8">
                <h3 className="text-[10px] tracking-[0.2em] text-stone uppercase font-bold mb-4">Specifications</h3>
                <dl className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs font-light">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="flex flex-col border-b border-warm-white/5 pb-2">
                      <dt className="text-stone text-[9px] uppercase tracking-wider mb-1">{key}</dt>
                      <dd className="text-warm-white font-medium">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="border-t border-warm-white/10 pt-6">
              <div className="flex gap-4 mb-4">
                {/* Quantity Controls */}
                <div className="flex items-center border border-warm-white/10">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2.5 text-stone hover:text-warm-white text-sm"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-mono font-medium text-warm-white w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2.5 text-stone hover:text-warm-white text-sm"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="btn-premium btn-premium-accent flex-grow py-3"
                >
                  <ShoppingBag className="w-4 h-4 mr-2 inline" /> Add to Cart
                </button>
              </div>

              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="flex items-center gap-2 text-xs text-stone hover:text-warm-white transition-colors"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'text-accent-red fill-accent-red' : ''}`} />
                  {isWishlisted ? 'REMOVE FROM WISHLIST' : 'ADD TO WISHLIST'}
                </button>
                <span className="text-[10px] tracking-widest text-accent-green uppercase flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Handcrafted Guarantee
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-warm-white/10 pt-16 mb-24">
          <h2 className="text-xl md:text-2xl font-serif text-warm-white font-light tracking-wide mb-8">
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.reviews.map((rev) => (
              <div key={rev.id} className="bg-graphite/40 border border-warm-white/5 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-sm font-medium text-warm-white block">{rev.author}</span>
                    <span className="text-[9px] font-mono text-stone">{rev.date}</span>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < rev.rating ? 'text-warm-white fill-warm-white' : 'text-stone/30'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-stone leading-relaxed font-light">{rev.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-warm-white/10 pt-16">
            <h2 className="text-xl md:text-2xl font-serif text-warm-white font-light tracking-wide mb-10">
              Related Essentials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onQuickView={(p) => setSelectedQuickView(p)}
                />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedQuickView}
        onClose={() => setSelectedQuickView(null)}
      />
    </div>
  );
}
