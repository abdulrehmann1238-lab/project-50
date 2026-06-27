'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: 'general',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', reason: 'general', message: '' });
    }, 1500);
  };

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12 min-h-screen">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left Column: Typography & Info */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-[10px] tracking-[0.3em] text-stone uppercase block mb-4 font-bold">
              GET IN TOUCH
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-light text-warm-white tracking-wide leading-tight mb-8">
              Let&apos;s Start the Conversation.
            </h1>
            <p className="text-sm text-stone font-light leading-relaxed max-w-md mb-12">
              Whether you are looking to secure a seasonal coffee allocation, commission an air-cooled restoration, or book a Patagonia road trip, our Monterey team is ready.
            </p>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6 text-xs text-stone font-light border-t border-warm-white/10 pt-8 font-sans">
            <div className="flex items-center gap-3">
              <MapPin className="w-4.5 h-4.5 text-stone" />
              <span>428 Heritage Trail, Monterey, CA 93940</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4.5 h-4.5 text-stone" />
              <span>inquiries@atelier.co</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4.5 h-4.5 text-stone" />
              <span>+1 (555) 019-2834</span>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="bg-graphite border border-warm-white/5 p-8 shadow-2xl relative">
          <h2 className="text-base text-warm-white font-medium border-b border-warm-white/5 pb-4 mb-6">
            Bespoke Inquiry Form
          </h2>

          {status === 'error' && (
            <div className="mb-6 bg-accent-red/10 border border-accent-red/30 p-3 text-xs text-accent-red text-center font-mono">
              ALL FIELDS ARE MANDATORY.
            </div>
          )}

          {status === 'success' && (
            <div className="mb-6 bg-accent-green/10 border border-accent-green/30 p-3 text-xs text-accent-green text-center font-mono">
              MESSAGE TRANSMITTED SUCCESSFUL. WE WILL REPLY IN 24 HOURS.
            </div>
          )}

          <form onSubmit={handleInquirySubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-widest text-stone">Your Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'loading'}
                className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white uppercase tracking-widest font-sans"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-widest text-stone">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'loading'}
                className="bg-transparent border-b border-warm-white/20 py-2 text-xs text-warm-white focus:outline-none focus:border-warm-white uppercase tracking-widest font-sans"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-widest text-stone font-bold">Nature of Inquiry</label>
              <select
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                disabled={status === 'loading'}
                className="bg-graphite border border-warm-white/10 py-2 px-3 text-xs text-warm-white focus:outline-none focus:border-warm-white transition-colors tracking-widest font-sans uppercase rounded-none cursor-pointer mt-1"
              >
                <option value="general">GENERAL INTEREST</option>
                <option value="coffee">COFFEE BEAN ALLOCATIONS</option>
                <option value="cars">CLASSIC PORSCHE RESTORATIONS</option>
                <option value="travel">CURATED TRAVEL ARRANGEMENTS</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[9px] uppercase tracking-widest text-stone">Message</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'loading'}
                placeholder="DESCRIBE YOUR INQUIRY IN DETAIL..."
                className="bg-transparent border border-warm-white/20 p-3 text-xs text-warm-white focus:outline-none focus:border-warm-white placeholder:text-stone/40 resize-none font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-premium btn-premium-accent self-start py-3 mt-2 flex items-center gap-2"
            >
              {status === 'loading' ? (
                <>
                  <motion.div
                    className="w-4 h-4 border border-warm-white/30 border-t-warm-white rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  />
                  TRANSMITTING...
                </>
              ) : status === 'success' ? (
                <>
                  <Check className="w-4 h-4 text-accent-green" /> INQUIRY SENT
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-1 inline" /> Send Message
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
