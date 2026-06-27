'use client';

import { Product, useApp } from '@/context/AppContext';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative flex flex-col justify-between bg-graphite border border-warm-white/5 p-4 transition-all duration-500 hover:border-warm-white/20 select-none">
      
      {/* Wishlist Button (Top Right) */}
      <button
        onClick={() => toggleWishlist(product.id)}
        className="absolute top-6 right-6 z-10 p-2 bg-black/40 backdrop-blur-md rounded-full border border-warm-white/10 text-stone hover:text-accent-red hover:border-accent-red/40 transition-colors"
        aria-label="Toggle Wishlist"
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'text-accent-red fill-accent-red' : ''}`} />
      </button>

      {/* Product Image */}
      <Link href={`/shop/product/${product.id}`} className="block aspect-[4/5] bg-charcoal overflow-hidden mb-6 relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Quick Action Overlay on Desktop Hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.preventDefault();
              onQuickView(product);
            }}
            className="p-3 bg-warm-white text-dark hover:bg-stone hover:text-white transition-colors"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
          
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, 1);
            }}
            className="p-3 bg-warm-white text-dark hover:bg-stone hover:text-white transition-colors"
            title="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </Link>

      {/* Info Section */}
      <div className="flex flex-col gap-1.5">
        <span className="text-[9px] tracking-[0.25em] text-stone uppercase font-bold">
          {product.category}
        </span>
        <div className="flex justify-between items-start gap-4">
          <h3 className="text-sm font-sans font-medium text-warm-white tracking-wide hover:underline">
            <Link href={`/shop/product/${product.id}`}>{product.name}</Link>
          </h3>
          <span className="text-sm font-light text-stone font-mono tabular-nums">
            ${product.price}
          </span>
        </div>
      </div>
      
    </div>
  );
}
