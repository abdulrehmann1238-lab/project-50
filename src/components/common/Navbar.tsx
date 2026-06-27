'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function Navbar() {
  const pathname = usePathname();
  const { cart, wishlist, isLoggedIn, removeFromCart, updateCartQuantity } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  // Monitor scroll to shrink navbar and add background blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu or drawer when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCartOpen(false);
    setActiveMegaMenu(null);
  }, [pathname]);

  const navLinks = [
    { name: 'Coffee', path: '/coffee' },
    { name: 'Cars', path: '/cars' },
    { name: 'Travel', path: '/travel' },
    { name: 'Shop', path: '/shop' },
    { name: 'Partners', path: '/partners' },
    { name: 'Work With Us', path: '/work' },
    { name: 'Contact', path: '/contact' },
  ];

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out border-b ${
          isScrolled
            ? 'py-4 bg-black/80 backdrop-blur-md border-warm-white/10 shadow-lg'
            : 'py-6 bg-transparent border-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden text-warm-white hover:text-stone transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-xl md:text-2xl font-serif tracking-[0.25em] font-light text-warm-white hover:opacity-85 transition-opacity">
              ATELIER
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative group py-2"
                onMouseEnter={() => {
                  if (['Coffee', 'Cars', 'Travel', 'Shop'].includes(link.name)) {
                    setActiveMegaMenu(link.name.toLowerCase());
                  } else {
                    setActiveMegaMenu(null);
                  }
                }}
              >
                <Link
                  href={link.path}
                  className={`text-[11px] tracking-[0.2em] font-medium uppercase transition-colors relative pb-1 ${
                    pathname === link.path ? 'text-warm-white' : 'text-stone hover:text-warm-white'
                  }`}
                >
                  {link.name}
                  {['Coffee', 'Cars', 'Travel', 'Shop'].includes(link.name) && (
                    <ChevronDown className="inline-block w-3 h-3 ml-1 transition-transform group-hover:rotate-180" />
                  )}
                  {pathname === link.path && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute left-0 bottom-0 w-full h-[1px] bg-warm-white"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </div>
            ))}
          </nav>

          {/* Right Utilities (Search, Wishlist, Account, Cart) */}
          <div className="flex items-center space-x-5 md:space-x-6">
            <Link
              href="/search"
              className="text-stone hover:text-warm-white transition-colors"
              aria-label="Search"
            >
              <Search className="w-4 h-4 md:w-5 md:h-5" />
            </Link>

            <Link
              href="/account?tab=wishlist"
              className="text-stone hover:text-warm-white transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4 md:w-5 md:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-red text-warm-white text-[8px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              className="text-stone hover:text-warm-white transition-colors"
              aria-label="Account"
            >
              <User className="w-4 h-4 md:w-5 md:h-5" />
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="text-stone hover:text-warm-white transition-colors relative flex items-center"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-green text-warm-white text-[8px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {activeMegaMenu && (
            <motion.div
              className="hidden lg:block absolute left-0 right-0 top-full bg-graphite border-b border-warm-white/10 z-30 shadow-2xl overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <div className="max-w-[1400px] mx-auto px-12 py-10 grid grid-cols-4 gap-8">
                {activeMegaMenu === 'coffee' && (
                  <>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">The Brew</h4>
                      <ul className="space-y-2 text-sm text-stone">
                        <li><Link href="/coffee#roasts" className="hover:text-warm-white transition-colors">Our Single-Origins</Link></li>
                        <li><Link href="/coffee#recipes" className="hover:text-warm-white transition-colors">Brewing Guides & Recipes</Link></li>
                        <li><Link href="/shop?category=coffee" className="hover:text-warm-white transition-colors">Shop Coffee Beans</Link></li>
                      </ul>
                    </div>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">Philosophy</h4>
                      <p className="text-xs text-stone leading-relaxed">
                        Ethically sourced micro-lots, roasted meticulously to profile, highlighting origin specific notes.
                      </p>
                    </div>
                    <div className="col-span-2 relative h-40 overflow-hidden group">
                      <img
                        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600"
                        alt="Coffee Pour Over"
                        className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                        <span className="text-xs tracking-widest text-warm-white font-medium uppercase">Explore Coffee Craft &rarr;</span>
                      </div>
                    </div>
                  </>
                )}

                {activeMegaMenu === 'cars' && (
                  <>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">The Garage</h4>
                      <ul className="space-y-2 text-sm text-stone">
                        <li><Link href="/cars#restorations" className="hover:text-warm-white transition-colors">Active Restorations</Link></li>
                        <li><Link href="/cars#gallery" className="hover:text-warm-white transition-colors">Vintage Fleet Gallery</Link></li>
                        <li><Link href="/shop?category=cars" className="hover:text-warm-white transition-colors">Driving Accessories</Link></li>
                      </ul>
                    </div>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">Restorations</h4>
                      <p className="text-xs text-stone leading-relaxed">
                        Precision preservation of mid-century Italian & German air-cooled masterpieces. Built to be driven.
                      </p>
                    </div>
                    <div className="col-span-2 relative h-40 overflow-hidden group">
                      <img
                        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600"
                        alt="Vintage Car"
                        className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                        <span className="text-xs tracking-widest text-warm-white font-medium uppercase">View Vintage Fleet &rarr;</span>
                      </div>
                    </div>
                  </>
                )}

                {activeMegaMenu === 'travel' && (
                  <>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">Expeditions</h4>
                      <ul className="space-y-2 text-sm text-stone">
                        <li><Link href="/travel#itineraries" className="hover:text-warm-white transition-colors">Bespoke Slow Travels</Link></li>
                        <li><Link href="/travel#journal" className="hover:text-warm-white transition-colors">Nomadic Journal Stories</Link></li>
                        <li><Link href="/shop?category=travel" className="hover:text-warm-white transition-colors">Adventure Utility Gear</Link></li>
                      </ul>
                    </div>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">Slow Travel</h4>
                      <p className="text-xs text-stone leading-relaxed">
                        Curating slow journeys designed to reconnect with local craftsmanship, geology, and silence.
                      </p>
                    </div>
                    <div className="col-span-2 relative h-40 overflow-hidden group">
                      <img
                        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600"
                        alt="Scenic road trip"
                        className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                        <span className="text-xs tracking-widest text-warm-white font-medium uppercase">Explore Journeys &rarr;</span>
                      </div>
                    </div>
                  </>
                )}

                {activeMegaMenu === 'shop' && (
                  <>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">Categories</h4>
                      <ul className="space-y-2 text-sm text-stone">
                        <li><Link href="/shop?category=coffee" className="hover:text-warm-white transition-colors">Bespoke Roasts</Link></li>
                        <li><Link href="/shop?category=cars" className="hover:text-warm-white transition-colors">Automotive & Garage</Link></li>
                        <li><Link href="/shop?category=travel" className="hover:text-warm-white transition-colors">Travel Gear & Luggage</Link></li>
                      </ul>
                    </div>
                    <div className="col-span-1">
                      <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold mb-4">Latest In</h4>
                      <ul className="space-y-2 text-sm text-stone">
                        <li><Link href="/shop/product/blend-house" className="hover:text-warm-white transition-colors">Atelier House Blend</Link></li>
                        <li><Link href="/shop/product/weekender-duffle" className="hover:text-warm-white transition-colors">Utility Weekender</Link></li>
                        <li><Link href="/shop/product/driving-gloves" className="hover:text-warm-white transition-colors">Italian Driving Gloves</Link></li>
                      </ul>
                    </div>
                    <div className="col-span-2 flex flex-col justify-center border-l border-warm-white/10 pl-8">
                      <span className="text-[10px] tracking-[0.2em] text-accent-green uppercase font-bold mb-1">Global Shipping</span>
                      <p className="text-xs text-stone mb-4">
                        Complimentary shipping on all orders over $150. Carefully packed in zero-impact recyclable linen wraps.
                      </p>
                      <Link href="/shop" className="text-xs tracking-widest text-warm-white hover:underline uppercase">Enter Storefront &rarr;</Link>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black z-50 flex flex-col justify-between p-8 md:p-12 lg:hidden"
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex justify-between items-center">
              <span className="text-lg font-serif tracking-[0.25em] font-light text-warm-white">
                ATELIER
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-warm-white hover:text-stone transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto text-left">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.5 }}
                >
                  <Link
                    href={link.path}
                    className={`text-2xl font-light tracking-widest uppercase hover:text-stone transition-colors ${
                      pathname === link.path ? 'text-warm-white font-medium' : 'text-stone'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-warm-white/10 pt-6 flex flex-col gap-3">
              <span className="text-[10px] tracking-widest text-stone uppercase">THE PREMIUM CO-OP</span>
              <span className="text-xs text-stone font-light">&copy; 2026 Atelier Lifestyle Co. All rights reserved.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            {/* Drawer */}
            <motion.div
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-graphite border-l border-warm-white/10 z-50 flex flex-col justify-between shadow-2xl p-6 md:p-8"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            >
              <div className="flex flex-col flex-grow overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-warm-white/10 pb-6 mb-6">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="w-5 h-5 text-warm-white" />
                    <h2 className="text-base tracking-[0.2em] font-light uppercase text-warm-white">
                      Your Cart ({totalCartItems})
                    </h2>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-stone hover:text-warm-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Items List */}
                <div className="flex-grow overflow-y-auto space-y-6 pr-2">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                      <ShoppingBag className="w-8 h-8 text-charcoal" />
                      <p className="text-sm text-stone font-light tracking-wide">
                        Your bag is currently empty.
                      </p>
                      <Link
                        href="/shop"
                        onClick={() => setIsCartOpen(false)}
                        className="text-xs uppercase tracking-widest text-warm-white hover:underline mt-2"
                      >
                        Browse Storefront &rarr;
                      </Link>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 pb-6 border-b border-warm-white/5"
                      >
                        <div className="w-20 h-20 bg-charcoal overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover grayscale"
                          />
                        </div>
                        <div className="flex-grow flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start gap-2">
                              <h3 className="text-xs md:text-sm font-sans tracking-wide text-warm-white font-medium">
                                <Link
                                  href={`/shop/product/${item.product.id}`}
                                  onClick={() => setIsCartOpen(false)}
                                  className="hover:underline"
                                >
                                  {item.product.name}
                                </Link>
                              </h3>
                              <span className="text-xs md:text-sm tabular-nums text-warm-white font-light">
                                ${item.product.price * item.quantity}
                              </span>
                            </div>
                            <span className="text-[10px] tracking-widest text-stone uppercase">
                              {item.product.category}
                            </span>
                          </div>

                          <div className="flex justify-between items-center mt-2">
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-warm-white/10">
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                                className="px-2 py-1 text-stone hover:text-warm-white text-xs"
                              >
                                -
                              </button>
                              <span className="px-2 text-xs font-sans text-warm-white tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                className="px-2 py-1 text-stone hover:text-warm-white text-xs"
                              >
                                +
                              </button>
                            </div>

                            {/* Delete Button */}
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-stone hover:text-accent-red transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Subtotal & Checkout */}
              {cart.length > 0 && (
                <div className="border-t border-warm-white/10 pt-6 mt-6 flex flex-col gap-4">
                  <div className="flex justify-between items-center text-warm-white">
                    <span className="text-xs tracking-widest uppercase text-stone">Subtotal</span>
                    <span className="text-lg font-light tabular-nums">${cartSubtotal}</span>
                  </div>
                  <p className="text-[10px] text-stone leading-relaxed">
                    Tax and shipping computed at checkout. Atelier items arrive in custom editorial boxes.
                  </p>
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="btn-premium btn-premium-accent w-full text-center mt-2"
                  >
                    Proceed To Checkout
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="text-xs text-center tracking-widest text-stone hover:text-warm-white uppercase mt-1"
                  >
                    View Shopping Bag
                  </Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
