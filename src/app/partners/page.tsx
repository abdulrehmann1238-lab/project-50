'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';

export default function Partners() {
  const partnersList = [
    {
      name: 'Porsche Classic',
      role: 'Chassis & Heritage Ally',
      alliance: 'We source certified Porsche Classic parts directly from Stuttgart. Our restorations are entered in local registry databases, respecting mechanical serial numbers.',
      logo: 'PORSCHE',
      img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=400',
    },
    {
      name: 'Leica Camera',
      role: 'Visual Documentation',
      alliance: 'Every Atelier journey is recorded using Leica M-System rangefinders. Leica provides our teams with optical equipment to document local craftsmen and wilderness landscapes.',
      logo: 'LEICA',
      img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400',
    },
    {
      name: 'Rimowa',
      role: 'Travel Luggage Co-Op',
      alliance: 'Rimowa supplies high-durability aluminum cases engineered to fit the custom-tailored rear seat luggage racks of our air-cooled garage cars.',
      logo: 'RIMOWA',
      img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=400',
    },
    {
      name: 'Hario Japan',
      role: 'Precision Brew Gear',
      alliance: 'We collaborate with Hario engineers in Tokyo to design solid copper drippers and custom kettles that withstand campfire conditions while holding heat curves.',
      logo: 'HARIO',
      img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400',
    }
  ];

  return (
    <div className="bg-bg-dark pt-32 pb-24 px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-24">
          <span className="text-[10px] tracking-[0.3em] text-stone uppercase block mb-4 font-bold">
            THE ALLIANCES
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light text-warm-white tracking-wide leading-tight mb-8">
            Allied In Heritage.
          </h1>
          <p className="text-lg text-stone font-light leading-relaxed">
            Atelier aligns with brands that value durability, mechanical history, and visual purity. Our collaborations go beyond simple logos; they are integrated partnerships that define how our items are built, recorded, and driven.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {partnersList.map((partner, idx) => (
            <motion.div
              key={idx}
              className="group bg-graphite border border-warm-white/5 p-6 flex flex-col justify-between transition-all duration-500 hover:border-warm-white/20"
              whileHover={{ y: -5 }}
            >
              <div className="flex justify-between items-start border-b border-warm-white/10 pb-6 mb-6">
                <div>
                  <h3 className="text-xl font-serif text-warm-white font-light">{partner.name}</h3>
                  <span className="text-[9px] tracking-widest text-stone uppercase font-bold mt-1 block">{partner.role}</span>
                </div>
                <span className="text-xs font-semibold tracking-[0.3em] text-stone group-hover:text-warm-white transition-colors duration-300">
                  {partner.logo}
                </span>
              </div>

              <div className="aspect-video bg-charcoal overflow-hidden mb-6 relative">
                <img
                  src={partner.img}
                  alt={partner.name}
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <p className="text-xs text-stone font-light leading-relaxed">
                {partner.alliance}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
