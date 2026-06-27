'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowUpRight, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { useApp, Product } from '@/context/AppContext';
import ProductCard from '@/components/shop/ProductCard';
import QuickViewModal from '@/components/shop/QuickViewModal';

export default function Home() {
  const { products } = useApp();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const videoPreviewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Parallax and Scale Effect
    if (heroBgRef.current && heroRef.current) {
      gsap.to(heroBgRef.current, {
        scale: 1.15,
        y: '8%',
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // 2. Hero Title Fade Out & Translate
    if (heroTitleRef.current && heroRef.current) {
      gsap.to(heroTitleRef.current, {
        y: '30%',
        opacity: 0.1,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // 3. Stats Fade and Stagger
    if (statsRef.current) {
      const statItems = statsRef.current.querySelectorAll('.stat-item');
      gsap.fromTo(
        statItems,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
          },
        }
      );
    }

    // 4. Video Section Reveal Mask
    if (videoPreviewRef.current) {
      gsap.fromTo(
        videoPreviewRef.current,
        { clipPath: 'polygon(10% 10%, 90% 10%, 90% 90%, 10% 90%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: videoPreviewRef.current,
            start: 'top 90%',
            end: 'bottom 40%',
            scrub: true,
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const pillars = [
    {
      title: 'Coffee Craft',
      sub: 'ROAST NO. 84',
      desc: 'Micro-lots ethically sourced and slow roasted in stone garages.',
      img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800',
      link: '/coffee',
    },
    {
      title: 'Classic Garage',
      sub: 'RESTOS & REBUILD',
      desc: 'Preserving air-cooled classic European sports cars and details.',
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
      link: '/cars',
    },
    {
      title: 'Curated Travels',
      sub: 'SLOW EXPEDITIONS',
      desc: 'Bespoke road trips designed around wilderness and local craft.',
      img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800',
      link: '/travel',
    },
  ];

  const partners = [
    { name: 'Leica', logo: 'LEICA' },
    { name: 'Porsche', logo: 'PORSCHE' },
    { name: 'Rimowa', logo: 'RIMOWA' },
    { name: 'GQ Magazine', logo: 'GQ' },
    { name: 'Hario', logo: 'HARIO' },
    { name: 'Vibram', logo: 'VIBRAM' },
  ];

  const articles = [
    {
      date: 'MAY 15, 2026',
      title: 'Restoring the 1968 911L: A Quest for Originality',
      category: 'Automotive',
      img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=600',
      link: '/cars',
    },
    {
      date: 'JUNE 02, 2026',
      title: 'The Slow Guide to Norway’s Atlantic Coast Road',
      category: 'Travel',
      img: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=600',
      link: '/travel',
    },
    {
      date: 'JUNE 20, 2026',
      title: 'Why Elevation and Soil Composition Define Yirgacheffe Coffee',
      category: 'Coffee',
      img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600',
      link: '/coffee',
    },
  ];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
        {/* Parallax Background */}
        <div className="absolute inset-0 w-full h-full opacity-60">
          <img
            ref={heroBgRef}
            src="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1600"
            alt="Atelier Lifestyle Hero"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0B0B0B]" />

        {/* Hero Central Copy */}
        <div ref={heroTitleRef} className="relative z-10 text-center px-6 flex flex-col items-center">
          <span className="text-[10px] md:text-xs tracking-[0.6em] text-stone uppercase mb-4 block animate-pulse">
            LIFESTYLE COLLECTIVE
          </span>
          <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-serif tracking-[0.2em] font-light text-warm-white mb-8">
            ATELIER
          </h1>
          <p className="text-xs md:text-sm tracking-[0.35em] text-stone font-light max-w-lg leading-relaxed uppercase">
            A Cohort of Coffee, Classic Motors, & Journeys
          </p>
          <div className="flex gap-4 mt-12">
            <Link href="/shop" className="btn-premium">
              Shop Artifacts
            </Link>
            <Link href="/about" className="btn-premium btn-premium-accent">
              Our Narrative
            </Link>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none">
          <span className="text-[9px] tracking-[0.3em] text-stone uppercase">SCROLL TO ENTER</span>
          <motion.div
            className="w-[1px] h-10 bg-warm-white/20 relative overflow-hidden"
            animate={{ height: [40, 20, 40] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full h-1/2 bg-warm-white"
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </section>

      {/* 2. THE THREE PILLARS EXPANDING GRID */}
      <section className="bg-bg-dark py-24 md:py-32 px-6 lg:px-12 border-b border-warm-white/10">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 md:mb-24">
            <div>
              <span className="text-[10px] tracking-[0.25em] text-stone uppercase block mb-3 font-bold">
                01 / PHILOSOPHY
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-light text-warm-white tracking-wide">
                Built Around Devotion.
              </h2>
            </div>
            <p className="text-sm text-stone font-light leading-relaxed max-w-md">
              We design, roast, and explore. Every single detail is treated with the same patience and high-standard craftsmanship.
            </p>
          </div>

          {/* Pillars Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => (
              <Link
                key={idx}
                href={pillar.link}
                className="group relative flex flex-col justify-between aspect-[4/5] bg-graphite border border-warm-white/5 p-8 transition-all duration-700 hover:border-warm-white/20 overflow-hidden"
              >
                {/* Background Image Zoom & Color Fade */}
                <div className="absolute inset-0 w-full h-full opacity-20 group-hover:opacity-40 transition-opacity duration-700 z-0">
                  <img
                    src={pillar.img}
                    alt={pillar.title}
                    className="w-full h-full object-cover grayscale transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] tracking-[0.2em] text-stone uppercase font-bold">
                      {pillar.sub}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-stone group-hover:text-warm-white transition-colors duration-300" />
                  </div>

                  <div>
                    <h3 className="text-2xl md:text-3xl font-serif text-warm-white font-light tracking-wide mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-stone font-light leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL METRICS & STATS */}
      <section ref={statsRef} className="bg-graphite py-20 px-6 lg:px-12 border-b border-warm-white/10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="stat-item border-l border-warm-white/10 pl-6 flex flex-col gap-2">
            <span className="text-[10px] tracking-widest text-stone uppercase">Atmosphere</span>
            <span className="text-3xl md:text-4xl font-serif text-warm-white font-light">8.4 Bar</span>
            <p className="text-xs text-stone font-light">Precision extraction benchmark for single-origin espresso.</p>
          </div>
          <div className="stat-item border-l border-warm-white/10 pl-6 flex flex-col gap-2">
            <span className="text-[10px] tracking-widest text-stone uppercase">Garage Motors</span>
            <span className="text-3xl md:text-4xl font-serif text-warm-white font-light">Air-Cooled</span>
            <p className="text-xs text-stone font-light">Dedicated to air-cooled Porsche restorations prior to 1989.</p>
          </div>
          <div className="stat-item border-l border-warm-white/10 pl-6 flex flex-col gap-2">
            <span className="text-[10px] tracking-widest text-stone uppercase">Travel Gear</span>
            <span className="text-3xl md:text-4xl font-serif text-warm-white font-light">18 oz.</span>
            <p className="text-xs text-stone font-light">Heavy waxed cotton canvas build, weather-resistant utility bags.</p>
          </div>
          <div className="stat-item border-l border-warm-white/10 pl-6 flex flex-col gap-2">
            <span className="text-[10px] tracking-widest text-stone uppercase">Curation</span>
            <span className="text-3xl md:text-4xl font-serif text-warm-white font-light">Bespoke</span>
            <p className="text-xs text-stone font-light">Slow, detailed journeys designed to reconnect with local design.</p>
          </div>
        </div>
      </section>

      {/* 4. CINEMATIC VIDEO PREVIEW PANEL */}
      <section className="bg-bg-dark py-24 md:py-32 px-6 lg:px-12 border-b border-warm-white/10">
        <div className="max-w-[1200px] mx-auto text-center flex flex-col items-center">
          <span className="text-[10px] tracking-[0.25em] text-stone uppercase block mb-3 font-bold">
            02 / MOTION JOURNAL
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-warm-white font-light tracking-wide mb-12 max-w-2xl">
            Where Machine Meets Mountain.
          </h2>

          {/* Mask Reveal Video Area */}
          <div
            ref={videoPreviewRef}
            onClick={() => setIsVideoOpen(true)}
            className="w-full aspect-video bg-graphite relative overflow-hidden group cursor-pointer border border-warm-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1486496146582-9ffcd0b2b2b7?q=80&w=1200"
              alt="Vintage Porsche driving"
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
            />
            {/* Magnetic Play Button overlay */}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <motion.div
                className="w-16 h-16 md:w-20 md:h-20 bg-warm-white text-dark rounded-full flex items-center justify-center transition-transform group-hover:scale-110 shadow-2xl"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="w-6 h-6 fill-dark ml-1 text-dark" />
              </motion.div>
            </div>
            
            <div className="absolute bottom-6 left-6 flex items-center gap-3 text-xs tracking-widest text-warm-white/70 uppercase">
              <span>WATCH SHORT DOCUMENTARY (3:15)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHOP PRODUCTS CAROUSEL */}
      <section className="bg-bg-dark py-24 md:py-32 px-6 lg:px-12 border-b border-warm-white/10">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] tracking-[0.25em] text-stone uppercase block mb-3 font-bold">
                03 / PRODUCTS
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-warm-white font-light tracking-wide">
                Bespoke Essentials.
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-widest text-stone hover:text-warm-white flex items-center gap-1 transition-colors"
            >
              Browse All <ArrowRight className="w-4.5 h-4.5" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(0, 3).map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onQuickView={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. EDITORIAL LIFESTYLE GALLERY */}
      <section className="bg-bg-dark py-24 md:py-32 px-6 lg:px-12 border-b border-warm-white/10">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col text-center items-center mb-16">
            <span className="text-[10px] tracking-[0.25em] text-stone uppercase block mb-3 font-bold">
              04 / VISUAL JOURNAL
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-warm-white font-light tracking-wide">
              Slow Life Captured.
            </h2>
          </div>

          {/* Editorial Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="aspect-[3/4] bg-graphite overflow-hidden relative group">
              <img
                src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400"
                alt="Coffee filter drip"
                className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <span className="text-[10px] tracking-widest text-stone uppercase">BEANS & BREWING</span>
                <span className="text-xs text-warm-white font-light">Morning extraction in our Monterey studio.</span>
              </div>
            </div>

            <div className="aspect-[3/4] bg-graphite overflow-hidden relative group md:translate-y-8">
              <img
                src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=400"
                alt="Classic dial dashboard"
                className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <span className="text-[10px] tracking-widest text-stone uppercase">MOTORS & INSTRUMENTS</span>
                <span className="text-xs text-warm-white font-light">Original dial detail on a 1968 classic.</span>
              </div>
            </div>

            <div className="aspect-[3/4] bg-graphite overflow-hidden relative group">
              <img
                src="https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=400"
                alt="Norway mountains and road"
                className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <span className="text-[10px] tracking-widest text-stone uppercase">JOURNEYS & ROADS</span>
                <span className="text-xs text-warm-white font-light">The silence of early morning climbs in Norway.</span>
              </div>
            </div>

            <div className="aspect-[3/4] bg-graphite overflow-hidden relative group md:translate-y-8">
              <img
                src="https://images.unsplash.com/photo-1559056131-05a9f0651803?q=80&w=400"
                alt="Coffee cup and watch"
                className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                <span className="text-[10px] tracking-widest text-stone uppercase">CURATED ACCENTS</span>
                <span className="text-xs text-warm-white font-light">Tasting notes written over vintage watch repairs.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RECENT JOURNAL ARTICLES */}
      <section className="bg-bg-dark py-24 md:py-32 px-6 lg:px-12 border-b border-warm-white/10">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[10px] tracking-[0.25em] text-stone uppercase block mb-3 font-bold">
                05 / JOURNAL
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-warm-white font-light tracking-wide">
                Latest Content.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((art, idx) => (
              <Link
                key={idx}
                href={art.link}
                className="group flex flex-col gap-6 p-4 bg-graphite/40 border border-transparent hover:border-warm-white/10 hover:bg-graphite/60 transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden bg-charcoal">
                  <img
                    src={art.img}
                    alt={art.title}
                    className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-102"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-3 text-[10px] font-sans font-bold tracking-widest text-stone">
                    <span>{art.date}</span>
                    <span>&bull;</span>
                    <span className="uppercase text-warm-white">{art.category}</span>
                  </div>
                  <h3 className="text-lg font-serif text-warm-white font-light leading-snug group-hover:underline">
                    {art.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PRESS TESTIMONIALS */}
      <section className="bg-graphite py-24 px-6 lg:px-12 border-b border-warm-white/10 text-center">
        <div className="max-w-[1000px] mx-auto flex flex-col items-center gap-8">
          <div className="flex gap-1 text-warm-white">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4.5 h-4.5 fill-warm-white" />
            ))}
          </div>
          <blockquote className="text-2xl md:text-4xl font-serif font-light text-warm-white italic leading-relaxed">
            &ldquo;Atelier doesn&apos;t just sell products; they curate a mood. From the air-cooled engines in their Monterey workshop to the floral honey notes of their single-origin coffee, every detail feels handcrafted.&rdquo;
          </blockquote>
          <cite className="text-xs tracking-[0.25em] text-stone uppercase not-italic font-bold">
            &mdash; Cond&eacute; Nast Traveler
          </cite>
        </div>
      </section>

      {/* 9. PARTNER LOGO WALL */}
      <section className="bg-bg-dark py-16 px-6 lg:px-12 select-none">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-around gap-12 opacity-40">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="text-warm-white font-sans text-xs md:text-sm tracking-[0.4em] font-semibold hover:opacity-100 transition-opacity duration-300"
              title={partner.name}
            >
              {partner.logo}
            </div>
          ))}
        </div>
      </section>

      {/* Reusable Modals */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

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
              className="w-full max-w-4xl aspect-video bg-black z-10 border border-warm-white/10 relative shadow-2xl"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute -top-10 right-0 text-stone hover:text-warm-white flex items-center gap-1 text-xs tracking-widest uppercase font-mono"
              >
                Close <ArrowRight className="w-4 h-4 rotate-45" />
              </button>
              
              {/* Fake Premium Styled Video Player */}
              <div className="w-full h-full relative group">
                <iframe
                  className="w-full h-full grayscale"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="Atelier Documentary Video"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
