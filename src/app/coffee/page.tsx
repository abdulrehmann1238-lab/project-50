'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Compass, Thermometer, Droplet, ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CoffeePage() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const recipes = [
    {
      method: 'V60 Pour-Over',
      ratio: '1:16 (15g Coffee / 240g Water)',
      temp: '93°C (200°F)',
      grind: 'Medium-Fine (like sand)',
      time: '3:00 mins',
      steps: [
        'Rinse paper filter with hot water to remove paper taste.',
        'Add ground coffee, shake to level, and tare scale.',
        'Pour 40g water for a 45-second bloom, stirring gently.',
        'Pour remaining water in concentric circles up to 240g.',
        'Swirl once and let it draw down completely.'
      ]
    },
    {
      method: 'Bespoke Espresso',
      ratio: '1:2 (18g Coffee / 36g Yield)',
      temp: '94°C (201°F)',
      grind: 'Fine (powdery)',
      time: '26-28 secs',
      steps: [
        'Distribute coffee grounds evenly in portafilter.',
        'Tamp level with consistent pressure.',
        'Pre-infuse for 3 seconds if machine allows.',
        'Extract to target yield in 26-28 seconds at 8.4 Bar.',
        'Aim for rich, thick hazelnut crema.'
      ]
    }
  ];

  const coffees = [
    {
      id: 'blend-house',
      name: 'Atelier House Blend',
      origin: 'Brazil & Guatemala',
      notes: 'Cocoa, Hazelnut, Orange Zest',
      img: 'https://images.unsplash.com/photo-1559056131-05a9f0651803?q=80&w=600',
    },
    {
      id: 'ethiopia-yirg',
      name: 'Ethiopia Yirgacheffe',
      origin: 'Yirgacheffe, 1900m',
      notes: 'Jasmine, Bergamot, Raw Honey',
      img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600',
    }
  ];

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-[10px] tracking-[0.3em] text-stone uppercase block mb-4 font-bold">
            PILLAR / COFFEE
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-warm-white tracking-wide leading-tight mb-8">
            Slow Roasted, Single-Origin.
          </h1>
          <p className="text-lg text-stone font-light leading-relaxed">
            We roast in small 12kg batches in Monterey. We focus on high-elevation micro-lots because of their density, which allows us to roast lightly and preserve the organic floral and fruity notes native to the volcanic soils.
          </p>
        </div>

        {/* Featured Roasts Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {coffees.map((coffee) => (
            <div key={coffee.id} className="group relative bg-graphite border border-warm-white/5 p-6 transition-all hover:border-warm-white/15">
              <div className="aspect-[16/10] bg-charcoal overflow-hidden mb-6 relative">
                <img
                  src={coffee.img}
                  alt={coffee.name}
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[9px] tracking-widest text-stone uppercase font-bold">{coffee.origin}</span>
                  <h3 className="text-xl font-serif text-warm-white font-light tracking-wide mt-1">{coffee.name}</h3>
                </div>
                <Link
                  href={`/shop/product/${coffee.id}`}
                  className="text-xs uppercase tracking-widest text-stone hover:text-warm-white flex items-center gap-1 transition-colors mt-2"
                >
                  Order Beans <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <p className="text-xs text-stone font-mono tracking-wide">Tasting Notes: {coffee.notes}</p>
            </div>
          ))}
        </div>

        {/* Sensory Wheel / Science section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-32 items-center border-t border-warm-white/10 pt-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide mb-6">
              The Science of Roasting
            </h2>
            <p className="text-sm text-stone leading-relaxed font-light mb-6">
              We monitor temperature curves down to a tenth of a degree. During roasting, the beans undergo the Maillard reaction, caramelizing sugars and breaking down acids. By dropping the roast just seconds after the &apos;first crack&apos;, we preserve jasmine, bergamot, and cocoa notes before they are masked by charcoal flavors.
            </p>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-stone mb-1 uppercase tracking-widest font-mono">
                  <span>Sweetness</span>
                  <span>90%</span>
                </div>
                <div className="h-[2px] bg-charcoal w-full">
                  <div className="h-full bg-warm-white" style={{ width: '90%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-stone mb-1 uppercase tracking-widest font-mono">
                  <span>Acidity (Bright Floral)</span>
                  <span>85%</span>
                </div>
                <div className="h-[2px] bg-charcoal w-full">
                  <div className="h-full bg-warm-white" style={{ width: '85%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-stone mb-1 uppercase tracking-widest font-mono">
                  <span>Body (Mouthfeel)</span>
                  <span>75%</span>
                </div>
                <div className="h-[2px] bg-charcoal w-full">
                  <div className="h-full bg-warm-white" style={{ width: '75%' }} />
                </div>
              </div>
            </div>
          </div>
          
          <div
            onClick={() => setIsVideoOpen(true)}
            className="aspect-video bg-graphite overflow-hidden relative group cursor-pointer border border-warm-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800"
              alt="Pouring hot coffee"
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="w-16 h-16 bg-warm-white text-dark rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                <Play className="w-5 h-5 fill-dark ml-1 text-dark" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 text-[10px] tracking-widest text-warm-white/70 uppercase">
              WATCH BREWING VIDEO (2:30)
            </div>
          </div>
        </div>

        {/* Brewing guides & recipes */}
        <div className="border-t border-warm-white/10 pt-16">
          <h2 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide mb-12">
            The Atelier Brewing Guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {recipes.map((recipe, idx) => (
              <div key={idx} className="bg-graphite/40 border border-warm-white/5 p-8 flex flex-col gap-6">
                <div className="flex justify-between items-center border-b border-warm-white/10 pb-4">
                  <h3 className="text-xl font-serif text-warm-white font-light">{recipe.method}</h3>
                  <Coffee className="w-5 h-5 text-stone" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-xs font-light text-stone border-b border-warm-white/5 pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] uppercase tracking-widest">Ratio</span>
                    <span className="text-warm-white font-medium">{recipe.ratio}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] uppercase tracking-widest">Temp</span>
                    <span className="text-warm-white font-medium">{recipe.temp}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] uppercase tracking-widest">Grind</span>
                    <span className="text-warm-white font-medium">{recipe.grind}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] uppercase tracking-widest">Target Time</span>
                    <span className="text-warm-white font-medium">{recipe.time}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-[9px] uppercase tracking-widest text-stone font-bold">Steps</span>
                  <ol className="list-decimal pl-4 text-xs text-stone space-y-2 font-light">
                    {recipe.steps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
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
                title="Atelier Coffee Craft"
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
