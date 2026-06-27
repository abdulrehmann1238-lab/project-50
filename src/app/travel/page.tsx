'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Compass, Map, Calendar, Navigation } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function TravelPage() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const itineraries = [
    {
      title: 'Patagonia Wilderness',
      sub: 'THE ROUTE 40 EXPEDITION',
      duration: '10 Days',
      distance: '1,450 km',
      stops: 'Bariloche, El Calafate, Mount Fitz Roy',
      description: 'A rugged road trip across the empty wind-swept pampas of Argentina, driving towards the monolithic granite peaks of Fitz Roy.',
      img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600',
    },
    {
      title: 'Highlands & Islands',
      sub: 'SCOTTISH NORTH COAST 500',
      duration: '7 Days',
      distance: '830 km',
      stops: 'Inverness, Applecross, Skye, Torridon',
      description: 'A coastal drive through deep glens, crumbling castles, and peat-scented single-malt distilleries under heavy gray skies.',
      img: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=600',
    }
  ];

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-[10px] tracking-[0.3em] text-stone uppercase block mb-4 font-bold">
            PILLAR / EXPEDITIONS
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-warm-white tracking-wide leading-tight mb-8">
            Slow Journeys, Curated Routes.
          </h1>
          <p className="text-lg text-stone font-light leading-relaxed">
            We outline slow-travel itineraries. We design paths that favor secondary gravel roads, local artisan shops, historic mountain huts, and landscapes that encourage silence, matching the durability of our waxed canvas weekender bag.
          </p>
        </div>

        {/* Itinerary Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {itineraries.map((itinerary, idx) => (
            <div key={idx} className="group bg-graphite border border-warm-white/5 p-6 transition-all hover:border-warm-white/15">
              <div className="aspect-[16/10] bg-charcoal overflow-hidden mb-6 relative">
                <img
                  src={itinerary.img}
                  alt={itinerary.title}
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[9px] tracking-widest text-stone uppercase font-bold">{itinerary.sub}</span>
                  <h3 className="text-xl font-serif text-warm-white font-light tracking-wide mt-1">{itinerary.title}</h3>
                </div>
                <Link
                  href="/shop?category=travel"
                  className="text-xs uppercase tracking-widest text-stone hover:text-warm-white flex items-center gap-1 transition-colors mt-2"
                >
                  Shop Gear <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Itinerary Specs */}
              <div className="border-t border-warm-white/5 pt-6 grid grid-cols-3 gap-4 text-xs font-light text-stone mb-4">
                <div className="flex flex-col gap-1 border-r border-warm-white/5 pr-4">
                  <span className="text-[9px] uppercase tracking-widest flex items-center gap-1"><Calendar className="w-3 h-3" /> Time</span>
                  <span className="text-warm-white font-medium">{itinerary.duration}</span>
                </div>
                <div className="flex flex-col gap-1 border-r border-warm-white/5 pr-4">
                  <span className="text-[9px] uppercase tracking-widest flex items-center gap-1"><Map className="w-3 h-3" /> Distance</span>
                  <span className="text-warm-white font-medium">{itinerary.distance}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest flex items-center gap-1"><Navigation className="w-3 h-3" /> Stops</span>
                  <span className="text-warm-white font-medium truncate" title={itinerary.stops}>{itinerary.stops.split(',')[0]} &amp; more</span>
                </div>
              </div>
              <p className="text-xs text-stone font-light leading-relaxed">{itinerary.description}</p>
            </div>
          ))}
        </div>

        {/* Narrative & Video (Left Narrative, Right Play) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-32 items-center border-t border-warm-white/10 pt-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide mb-6">
              The Philosophy of the Open Road
            </h2>
            <p className="text-sm text-stone leading-relaxed font-light mb-6">
              Atelier journeys are not about rushing to a checkpoint. They are designed to let the landscape work on you. We provide custom route books mapping scenic coordinates, hand-selected lodging, and recommended coffee stops where you can fire up a gas stove and brew espresso at the road edge.
            </p>
            <div className="grid grid-cols-2 gap-6 text-xs text-stone font-light">
              <div className="flex gap-3">
                <Compass className="w-5 h-5 text-stone flex-shrink-0" />
                <div>
                  <h4 className="text-warm-white font-medium uppercase tracking-wider mb-1">Hand-Drawn Maps</h4>
                  <p className="leading-relaxed">Each traveler receives a physical map marked with local craftsman and lookouts.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Map className="w-5 h-5 text-stone flex-shrink-0" />
                <div>
                  <h4 className="text-warm-white font-medium uppercase tracking-wider mb-1">GPS Presets</h4>
                  <p className="leading-relaxed">Pre-loaded navigation links that avoid highway routes for backcountry discovery.</p>
                </div>
              </div>
            </div>
          </div>

          <div
            onClick={() => setIsVideoOpen(true)}
            className="aspect-video bg-graphite overflow-hidden relative group cursor-pointer border border-warm-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800"
              alt="Duffle bag near tent"
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="w-16 h-16 bg-warm-white text-dark rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                <Play className="w-5 h-5 fill-dark ml-1 text-dark" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 text-[10px] tracking-widest text-warm-white/70 uppercase">
              WATCH NORWAY ROAD TRIP (3:45)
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
                title="Atelier Travel Craft"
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
