'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowRight, BarChart2, Users, Globe } from 'lucide-react';
import Link from 'next/link';

export default function WorkWithUs() {
  const metrics = [
    { label: 'Annual Readers', value: '1.2M+', icon: Users },
    { label: 'Global Reach', value: '120+ Cites', icon: Globe },
    { label: 'Engagement Rate', value: '6.4%', icon: BarChart2 }
  ];

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-[10px] tracking-[0.3em] text-stone uppercase block mb-4 font-bold">
            PARTNERSHIP / MEDIA KIT
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-warm-white tracking-wide leading-tight mb-8">
            Co-Create With Atelier.
          </h1>
          <p className="text-lg text-stone font-light leading-relaxed">
            Atelier offers creative direction, photography, and publication partnerships for luxury brands looking to engage with an audience that values classic machinery, high-quality coffee, and slow curated itineraries.
          </p>
        </div>

        {/* Big Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div key={idx} className="bg-graphite border border-warm-white/5 p-8 flex flex-col gap-4">
                <Icon className="w-6 h-6 text-stone" />
                <div className="flex flex-col">
                  <span className="text-[10px] tracking-widest text-stone uppercase font-bold">{metric.label}</span>
                  <span className="text-3xl md:text-4xl font-serif text-warm-white font-light mt-1">{metric.value}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Charts Block (SVG Charts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-32 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide mb-6">
              Audience Demographics
            </h2>
            <p className="text-sm text-stone leading-relaxed font-light mb-6">
              Our audience consists of design-literate buyers, classic car owners, and discerning travelers. Over 68% work in architecture, technology, or creative arts, with a high household income that matches premium investments.
            </p>
            
            {/* Custom SVG Bar Graph */}
            <div className="bg-graphite/40 border border-warm-white/5 p-6 flex flex-col gap-4">
              <span className="text-[9px] uppercase tracking-widest text-stone font-bold">Age Demographics</span>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs text-stone font-mono">
                    <span>25 - 34 YRS</span>
                    <span>32%</span>
                  </div>
                  <div className="h-1 bg-charcoal w-full">
                    <motion.div
                      className="h-full bg-accent-green"
                      initial={{ width: 0 }}
                      whileInView={{ width: '32%' }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs text-stone font-mono">
                    <span>35 - 44 YRS</span>
                    <span>45%</span>
                  </div>
                  <div className="h-1 bg-charcoal w-full">
                    <motion.div
                      className="h-full bg-warm-white"
                      initial={{ width: 0 }}
                      whileInView={{ width: '45%' }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs text-stone font-mono">
                    <span>45 - 54 YRS</span>
                    <span>18%</span>
                  </div>
                  <div className="h-1 bg-charcoal w-full">
                    <motion.div
                      className="h-full bg-stone"
                      initial={{ width: 0 }}
                      whileInView={{ width: '18%' }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide mb-6">
              Platform Growth
            </h2>
            <p className="text-sm text-stone leading-relaxed font-light mb-6">
              Our growth is driven by editorial depth, high-production video stories, and seasonal catalog releases. We focus on long-form engagement that holds user retention for several minutes.
            </p>
            
            {/* Custom SVG Line Graph */}
            <div className="bg-graphite/40 border border-warm-white/5 p-6 flex flex-col gap-4">
              <span className="text-[9px] uppercase tracking-widest text-stone font-bold">Annual Traffic Trend (Millions)</span>
              <div className="relative h-28 w-full border-b border-l border-warm-white/10 flex items-end">
                {/* Simulated line using SVG */}
                <svg className="w-full h-full absolute inset-0 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <motion.path
                    d="M 0 90 Q 25 75 50 45 T 100 10"
                    fill="none"
                    stroke="#F5F5F3"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: 'easeInOut' }}
                  />
                  <motion.path
                    d="M 0 90 Q 25 75 50 45 T 100 10 L 100 100 L 0 100 Z"
                    fill="url(#gradient-chart)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.08 }}
                    transition={{ delay: 0.5, duration: 1 }}
                  />
                  <defs>
                    <linearGradient id="gradient-chart" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#F5F5F3" />
                      <stop offset="100%" stopColor="#000" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex justify-between w-full text-[9px] text-stone font-mono pt-2 translate-y-6">
                  <span>2023</span>
                  <span>2024</span>
                  <span>2025</span>
                  <span>2026 (EST)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="border-t border-warm-white/10 pt-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h3 className="text-xl md:text-2xl font-serif text-warm-white font-light mb-2">Request Full Media Kit</h3>
            <p className="text-xs text-stone font-light leading-relaxed">Includes advertising rates, custom video production pricing, and catalog schedules.</p>
          </div>
          <Link href="/contact" className="btn-premium btn-premium-accent">
            <Mail className="w-4 h-4 mr-2 inline" /> Inquire Partnerships
          </Link>
        </div>

      </div>
    </div>
  );
}
