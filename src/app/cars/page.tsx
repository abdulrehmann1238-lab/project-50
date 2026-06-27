'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Wrench, Shield, Compass, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CarsPage() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const fleet = [
    {
      name: '1968 Porsche 911L',
      chassis: '911805128',
      engine: '2.0L Air-Cooled Flat-Six',
      color: 'Irish Green',
      status: 'Restored to Original Spec',
      specs: {
        Output: '130 hp @ 6100 rpm',
        Gearbox: '5-Speed Manual (Type 901)',
        RestoPeriod: '18 Months',
      },
      img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=600',
    },
    {
      name: '1974 Alfa Romeo GTV 2000',
      chassis: 'AR2430582',
      engine: '2.0L Twin-Cam Inline-Four',
      color: 'Rosso Amaranto',
      status: 'Engine Rebuild / Interior Resto',
      specs: {
        Output: '132 hp @ 5500 rpm',
        Gearbox: '5-Speed Manual',
        RestoPeriod: '12 Months',
      },
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=600',
    }
  ];

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-[10px] tracking-[0.3em] text-stone uppercase block mb-4 font-bold">
            PILLAR / AUTOMOTIVE
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-warm-white tracking-wide leading-tight mb-8">
            Air-Cooled Restoration.
          </h1>
          <p className="text-lg text-stone font-light leading-relaxed">
            We preserve mid-century European machinery. Our focus is restoration that respects the original assembly lines, sourcing period-correct hardware, rebuilding mechanical flat-sixes, and restoring gauges to keep the analogue soul alive.
          </p>
        </div>

        {/* Fleet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {fleet.map((car, idx) => (
            <div key={idx} className="group bg-graphite border border-warm-white/5 p-6 transition-all hover:border-warm-white/15">
              <div className="aspect-[16/10] bg-charcoal overflow-hidden mb-6 relative">
                <img
                  src={car.img}
                  alt={car.name}
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[9px] tracking-widest text-accent-green uppercase font-bold">{car.status}</span>
                  <h3 className="text-xl font-serif text-warm-white font-light tracking-wide mt-1">{car.name}</h3>
                </div>
                <Link
                  href="/shop?category=cars"
                  className="text-xs uppercase tracking-widest text-stone hover:text-warm-white flex items-center gap-1 transition-colors mt-2"
                >
                  Shop Gear <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Technical Spec Table */}
              <div className="border-t border-warm-white/5 pt-4">
                <h4 className="text-[9px] uppercase tracking-widest text-stone font-bold mb-3">Technical Specifications</h4>
                <table className="w-full text-xs font-light text-stone">
                  <tbody>
                    <tr className="border-b border-warm-white/5 py-1">
                      <td className="py-1 uppercase text-[9px] tracking-wider">Chassis</td>
                      <td className="py-1 text-right text-warm-white font-mono">{car.chassis}</td>
                    </tr>
                    <tr className="border-b border-warm-white/5 py-1">
                      <td className="py-1 uppercase text-[9px] tracking-wider">Engine</td>
                      <td className="py-1 text-right text-warm-white">{car.engine}</td>
                    </tr>
                    <tr className="border-b border-warm-white/5 py-1">
                      <td className="py-1 uppercase text-[9px] tracking-wider">Color</td>
                      <td className="py-1 text-right text-warm-white">{car.color}</td>
                    </tr>
                    <tr className="border-b border-warm-white/5 py-1">
                      <td className="py-1 uppercase text-[9px] tracking-wider">Output</td>
                      <td className="py-1 text-right text-warm-white">{car.specs.Output}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Restoration Philosophy (Left Text, Right Video) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-32 items-center border-t border-warm-white/10 pt-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide mb-6">
              Analogue Preservation
            </h2>
            <p className="text-sm text-stone leading-relaxed font-light mb-6">
              Modern cars isolate the driver with screens and sound insulation. Vintage mechanics do the opposite. The heavy weight of the steering wheel, the mechanical clatter of the lifters, the smell of premium gasoline—all connect you directly to the road. Our goal is to restore that tactility.
            </p>
            <div className="grid grid-cols-2 gap-6 text-xs text-stone font-light">
              <div className="flex gap-3">
                <Wrench className="w-5 h-5 text-stone flex-shrink-0" />
                <div>
                  <h4 className="text-warm-white font-medium uppercase tracking-wider mb-1">OEM Hardware</h4>
                  <p className="leading-relaxed">We source original NOS hardware whenever possible to respect historical blueprints.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Shield className="w-5 h-5 text-stone flex-shrink-0" />
                <div>
                  <h4 className="text-warm-white font-medium uppercase tracking-wider mb-1">Preservation</h4>
                  <p className="leading-relaxed">We favor preserving original paint and interiors over absolute concourse replacements.</p>
                </div>
              </div>
            </div>
          </div>

          <div
            onClick={() => setIsVideoOpen(true)}
            className="aspect-video bg-graphite overflow-hidden relative group cursor-pointer border border-warm-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?q=80&w=800"
              alt="Vintage car wheel dials"
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="w-16 h-16 bg-warm-white text-dark rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                <Play className="w-5 h-5 fill-dark ml-1 text-dark" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 text-[10px] tracking-widest text-warm-white/70 uppercase">
              WATCH GARAGE REBUILD (3:05)
            </div>
          </div>
        </div>

      </div>

      {/* Cinematic Youtube Player Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              onClick={() => setIsVideoOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="w-full max-w-4xl aspect-video bg-black z-10 border border-warm-white/10 relative"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute -top-8 right-0 text-stone hover:text-warm-white text-xs tracking-widest uppercase"
              >
                Close &times;
              </button>
              <iframe
                className="w-full h-full grayscale"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Atelier Garage Craft"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
