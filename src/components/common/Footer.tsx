'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ArrowRight, Check } from 'lucide-react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }
    
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <footer className="bg-dark border-t border-warm-white/10 pt-20 pb-10 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Introduction */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <span className="text-lg font-serif tracking-[0.25em] font-light text-warm-white">
              ATELIER
            </span>
            <p className="text-sm text-stone leading-relaxed max-w-sm font-light">
              An editorial co-op expressing the intersections of single-origin coffee, vintage automotive preservation, and slow travel.
            </p>
            <div className="flex gap-4 mt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-stone hover:text-warm-white transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="text-stone hover:text-warm-white transition-colors"
                aria-label="YouTube"
              >
                <FaYoutube className="w-5 h-5" />
              </a>
              <a
                href="https://vimeo.com"
                target="_blank"
                rel="noreferrer"
                className="text-stone hover:text-warm-white transition-colors"
                aria-label="Vimeo"
              >
                <Compass className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold">Pillars</h4>
            <ul className="flex flex-col gap-2 text-sm text-stone font-light">
              <li><Link href="/coffee" className="hover:text-warm-white transition-colors">Coffee & Brews</Link></li>
              <li><Link href="/cars" className="hover:text-warm-white transition-colors">Vintage Garage</Link></li>
              <li><Link href="/travel" className="hover:text-warm-white transition-colors">Slow Expeditions</Link></li>
              <li><Link href="/shop" className="hover:text-warm-white transition-colors">Lifestyle Shop</Link></li>
            </ul>
          </div>

          {/* Brand Info Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold">Collaborations</h4>
            <ul className="flex flex-col gap-2 text-sm text-stone font-light">
              <li><Link href="/about" className="hover:text-warm-white transition-colors">Get To Know Us</Link></li>
              <li><Link href="/partners" className="hover:text-warm-white transition-colors">Our Partners</Link></li>
              <li><Link href="/work" className="hover:text-warm-white transition-colors">Work With Us</Link></li>
              <li><Link href="/contact" className="hover:text-warm-white transition-colors">Bespoke Inquiries</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[10px] tracking-[0.25em] text-stone uppercase font-bold">Newsletter</h4>
            <p className="text-xs text-stone leading-relaxed font-light">
              Receive curated travel narratives, garage restoration logs, and early access to roasting micro-lots.
            </p>
            
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'loading' || status === 'success'}
                placeholder="EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-warm-white/20 py-2 pr-10 text-xs tracking-widest text-warm-white focus:outline-none focus:border-warm-white transition-colors font-sans uppercase disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-stone hover:text-warm-white transition-colors"
                aria-label="Subscribe"
              >
                {status === 'loading' ? (
                  <motion.div
                    className="w-4 h-4 border border-warm-white/30 border-t-warm-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  />
                ) : status === 'success' ? (
                  <Check className="w-4 h-4 text-accent-green" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>

            <AnimatePresence>
              {status === 'error' && (
                <motion.p
                  className="text-[10px] text-accent-red font-sans mt-1"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  PLEASE ENTER A VALID EMAIL
                </motion.p>
              )}
              {status === 'success' && (
                <motion.p
                  className="text-[10px] text-accent-green font-sans mt-1 tracking-wider"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  WELCOME TO THE COLLECTIVE.
                </motion.p>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Huge Text & Copyright */}
        <div className="border-t border-warm-white/10 pt-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] tracking-[0.2em] text-stone uppercase">Atelier Studio & Co.</span>
            <ul className="flex gap-4 text-xs text-stone font-light">
              <li><Link href="/privacy" className="hover:text-warm-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-warm-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div className="text-right flex flex-col md:items-end gap-1">
            <span className="text-xs text-stone font-light">&copy; 2026 Atelier. All rights reserved.</span>
            <span className="text-[8px] tracking-[0.25em] text-stone/50 uppercase">Agency Premium Experience</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
