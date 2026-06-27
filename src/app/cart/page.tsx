'use client';

import { useApp } from '@/context/AppContext';
import { ShoppingBag, Trash2, ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, updateCartQuantity } = useApp();

  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = cartSubtotal > 150 ? 0 : 15;
  const estimatedTax = Math.round(cartSubtotal * 0.08);
  const cartTotal = cartSubtotal + shippingFee + estimatedTax;

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12 min-h-screen">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Title */}
        <div className="border-b border-warm-white/10 pb-6 mb-10 flex items-center justify-between">
          <h1 className="text-3xl font-serif text-warm-white font-light tracking-wide">
            Your Shopping Bag
          </h1>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest text-stone hover:text-warm-white flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="py-24 text-center flex flex-col items-center gap-4 border border-dashed border-warm-white/10">
            <ShoppingBag className="w-8 h-8 text-charcoal" />
            <p className="text-sm text-stone font-light tracking-wide">
              Your bag is currently empty.
            </p>
            <Link href="/shop" className="btn-premium mt-4">
              Return to Storefront
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left Column: Items List */}
            <div className="w-full lg:w-2/3 space-y-6">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex flex-col sm:flex-row gap-6 p-6 bg-graphite border border-warm-white/5 items-center justify-between"
                >
                  <div className="flex gap-4 items-center w-full sm:w-auto">
                    <div className="w-24 h-24 bg-charcoal overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover grayscale"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] tracking-widest text-stone uppercase font-bold">
                        {item.product.category}
                      </span>
                      <h3 className="text-sm md:text-base font-sans tracking-wide text-warm-white font-medium hover:underline">
                        <Link href={`/shop/product/${item.product.id}`}>{item.product.name}</Link>
                      </h3>
                      <span className="text-xs text-stone font-mono">${item.product.price} each</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-warm-white/5">
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-warm-white/10">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1.5 text-stone hover:text-warm-white text-xs"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-mono font-medium text-warm-white w-8 text-center tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 text-stone hover:text-warm-white text-xs"
                      >
                        +
                      </button>
                    </div>

                    <span className="text-sm font-light text-warm-white font-mono tabular-nums min-w-[60px] text-right">
                      ${item.product.price * item.quantity}
                    </span>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-stone hover:text-accent-red transition-colors p-2"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Order Summary */}
            <div className="w-full lg:w-1/3 bg-graphite border border-warm-white/5 p-8 flex flex-col gap-6">
              <h2 className="text-base tracking-[0.2em] font-light uppercase text-warm-white border-b border-warm-white/10 pb-4">
                Order Summary
              </h2>

              <div className="space-y-4 text-xs font-light text-stone">
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span className="text-warm-white font-mono tabular-nums">${cartSubtotal}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Shipping</span>
                  <span className="text-warm-white font-mono uppercase tracking-widest">
                    {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Estimated Tax (8%)</span>
                  <span className="text-warm-white font-mono tabular-nums">${estimatedTax}</span>
                </div>
                <div className="flex justify-between items-center border-t border-warm-white/10 pt-4 text-sm font-medium text-warm-white">
                  <span>Total</span>
                  <span className="text-lg font-light font-mono tabular-nums">${cartTotal}</span>
                </div>
              </div>

              <p className="text-[10px] text-stone leading-relaxed">
                Atelier wraps items in bespoke recycled linen wraps inside custom dark wood or cardboard box layouts. Free shipping on global orders above $150.
              </p>

              <button
                onClick={() => router.push('/checkout')}
                className="btn-premium btn-premium-accent w-full py-3"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
