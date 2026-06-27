'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Star, ShoppingBag, Eye } from 'lucide-react';
import { Product, useApp } from '@/context/AppContext';
import { useState } from 'react';
import Link from 'next/link';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Modal Content */}
        <motion.div
          className="bg-graphite border border-warm-white/10 w-full max-w-4xl max-h-[90vh] overflow-y-auto z-10 flex flex-col md:flex-row relative shadow-2xl"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-stone hover:text-warm-white transition-colors z-20"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image Gallery */}
          <div className="w-full md:w-1/2 p-6 flex flex-col gap-4">
            <div className="aspect-square bg-charcoal overflow-hidden relative">
              <img
                src={product.gallery[activeImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover grayscale hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {product.gallery.length > 1 && (
              <div className="flex gap-2">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-16 h-16 bg-charcoal border overflow-hidden transition-colors ${
                      activeImage === idx ? 'border-warm-white' : 'border-transparent hover:border-warm-white/40'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover grayscale" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-warm-white/10">
            <div>
              {/* Category */}
              <span className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold block mb-2">
                {product.category}
              </span>

              {/* Title & Price */}
              <div className="flex justify-between items-start gap-4 mb-4">
                <h2 className="text-xl md:text-2xl font-serif text-warm-white font-light tracking-wide">
                  {product.name}
                </h2>
                <span className="text-lg md:text-xl font-light text-warm-white font-mono tabular-nums">
                  ${product.price}
                </span>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < Math.floor(product.rating) ? 'text-warm-white fill-warm-white' : 'text-stone/30'
                    }`}
                  />
                ))}
                <span className="text-xs text-stone font-light ml-2 font-mono">({product.reviews.length})</span>
              </div>

              {/* Short Description */}
              <p className="text-sm text-stone leading-relaxed font-light mb-6">
                {product.description}
              </p>

              {/* Technical Specifications */}
              <div className="border-t border-warm-white/5 py-4 mb-6">
                <h3 className="text-[10px] tracking-[0.2em] text-stone uppercase font-bold mb-3">Specifications</h3>
                <dl className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs font-light">
                  {Object.entries(product.specs).slice(0, 4).map(([key, val]) => (
                    <div key={key} className="flex flex-col border-b border-warm-white/5 pb-1">
                      <dt className="text-stone text-[9px] uppercase tracking-wider">{key}</dt>
                      <dd className="text-warm-white truncate">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Actions */}
            <div>
              <div className="flex gap-4 mb-4">
                {/* Quantity input */}
                <div className="flex items-center border border-warm-white/10">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-stone hover:text-warm-white text-sm"
                  >
                    -
                  </button>
                  <span className="px-4 text-xs font-mono font-medium text-warm-white w-10 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-stone hover:text-warm-white text-sm"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart button */}
                <button
                  onClick={handleAddToCart}
                  className="btn-premium btn-premium-accent flex-grow"
                >
                  <ShoppingBag className="w-4 h-4 mr-2 inline" /> Add to Cart
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-warm-white/5 pt-4">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="flex items-center gap-2 text-xs text-stone hover:text-warm-white transition-colors"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'text-accent-red fill-accent-red' : ''}`} />
                  {isWishlisted ? 'WISHLISTED' : 'ADD TO WISHLIST'}
                </button>

                <Link
                  href={`/shop/product/${product.id}`}
                  onClick={onClose}
                  className="text-xs text-stone hover:text-warm-white flex items-center gap-1 uppercase tracking-widest font-mono"
                >
                  <Eye className="w-3.5 h-3.5" /> Full details
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
