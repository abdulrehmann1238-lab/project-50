'use client';

import { motion } from 'framer-motion';

export default function About() {
  const team = [
    {
      name: 'Julian Sterling',
      role: 'Creative Director & Co-Founder',
      bio: 'Formerly a creative director in London, Julian founded Atelier to merge his passion for slow travel with curated high-end editorial experiences.',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400',
    },
    {
      name: 'Matteo Rossi',
      role: 'Chief Automotive Architect',
      bio: 'Matteo spent 15 years in Modena restoring vintage sports cars. He oversees all air-cooled Porsche and classic Italian rebuilds in our Monterey workshop.',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400',
    },
    {
      name: 'Yuki Tanaka',
      role: 'Master Roaster',
      bio: 'Yuki studies roasting science and sensory evaluation in Kyoto. She curates our seasonal single-origin micro-lots, emphasizing clean floral notes.',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400',
    },
  ];

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-[10px] tracking-[0.3em] text-stone uppercase block mb-4 font-bold">
            ABOUT THE COLLECTIVE
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-warm-white tracking-wide leading-tight mb-8">
            Patience Is Our Only Currency.
          </h1>
          <p className="text-lg text-stone font-light leading-relaxed">
            Atelier was founded in 2021 as a shared space for three seemingly distinct passions. What we discovered was a singular philosophy: that whether you are extracting espresso, rebuilding an engine, or navigating a dirt road, the quality of the outcome depends entirely on the attention you pay to the details.
          </p>
        </div>

        {/* Brand Story (Two Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 mb-32 items-center border-t border-warm-white/10 pt-16">
          <div className="aspect-[4/5] bg-graphite overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800"
              alt="Atelier Workshop Table"
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide">
              The Monterey Workshop
            </h2>
            <p className="text-sm text-stone leading-relaxed font-light">
              Our headquarters is located on a coastal cliffside in Monterey, California. A former mid-century canning hangar, the space is split into three zones: a modern cleanroom laboratory for coffee roasting and sensory analysis, an active three-bay mechanical garage, and a library-style travel studio where we compile road trip itineraries.
            </p>
            <p className="text-sm text-stone leading-relaxed font-light">
              We welcome partners, owners, and travelers by appointment only. Here, you will find a warm cup of single-origin pour-over, the smell of premium motor oil, and leather-bound journals detailing journeys across Patagonia, Hokkaido, and the Scottish Highlands.
            </p>
          </div>
        </div>

        {/* The Team Grid */}
        <div className="mb-24">
          <div className="flex justify-between items-end border-b border-warm-white/10 pb-6 mb-12">
            <h3 className="text-xl md:text-2xl font-serif text-warm-white font-light tracking-wide">
              The Craftspeople
            </h3>
            <span className="text-[10px] tracking-widest text-stone uppercase">THE CO-OP</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((person, idx) => (
              <motion.div
                key={idx}
                className="group flex flex-col bg-graphite/40 border border-transparent hover:border-warm-white/10 hover:bg-graphite/60 p-6 transition-all duration-500"
                whileHover={{ y: -5 }}
              >
                <div className="aspect-square bg-charcoal overflow-hidden mb-6">
                  <img
                    src={person.img}
                    alt={person.name}
                    className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-103"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="text-base text-warm-white font-medium">{person.name}</h4>
                  <span className="text-[10px] tracking-widest text-stone uppercase font-bold">{person.role}</span>
                  <p className="text-xs text-stone font-light leading-relaxed mt-2">{person.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
