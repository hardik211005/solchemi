'use client'
import { motion } from 'framer-motion';
import Image from 'next/image';
import SteamParticles from '@/components/ui/SteamParticles';
import RevealText from '@/components/ui/RevealText';
import { fadeUp, stagger } from '@/lib/animations';
import { CAFE } from '@/lib/data';

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507133750073-7b4d13ba249f?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=500&h=650&auto=format&fit=crop",
];

export default function Hero() {
  // We duplicate the image array to ensure a seamless infinite scroll
  const duplicatedImages = [...HERO_IMAGES, ...HERO_IMAGES];

  return (
    <section className="relative w-full h-screen bg-espresso overflow-hidden flex flex-col justify-center items-center px-6 md:px-12 lg:px-24">
      {/* Background layers */}
      <SteamParticles />
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[100%] h-[50%] bg-amber opacity-[0.15] rounded-[100%] blur-[120px] pointer-events-none z-0" />

      {/* Infinite Scroll Image Marquee (z-index below text) */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden flex z-10 opacity-40 mix-blend-screen pointer-events-none">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 50 }}
          className="flex w-max gap-4 md:gap-8 px-4"
        >
          {duplicatedImages.map((src, i) => (
            <div key={i} className="relative w-[200px] md:w-[320px] lg:w-[400px] h-[280px] md:h-[440px] lg:h-[550px] overflow-hidden rounded-[4px] border border-cream/5 shadow-2xl">
              <Image 
                src={src} 
                alt="" 
                fill 
                className="object-cover grayscale-[80%] opacity-80" 
                sizes="(max-width: 768px) 200px, (max-width: 1024px) 320px, 400px"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Content (z-index above everything) */}
      <div className="relative z-20 max-w-5xl flex flex-col items-center text-center w-full mt-16 md:mt-0">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-mono text-amber/80 text-[11px] uppercase tracking-[0.3em] mb-8"
        >
          SHAHPUR JAT · NEW DELHI · EST. 2024
        </motion.div>

        <div className="flex flex-col items-center leading-[0.9] mb-10 font-cormorant drop-shadow-2xl">
          <RevealText text="Where soul" className="text-[72px] md:text-[100px] lg:text-[130px] italic font-thin tracking-tighter text-rust" />
          <RevealText text="meets alchemy." className="text-[72px] md:text-[100px] lg:text-[130px] italic font-thin tracking-tighter text-cream mt-[-5px] md:mt-[-10px]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 160 }}
          transition={{ duration: 1, delay: 1 }}
          className="h-[1px] bg-rust mb-10 opacity-70"
        />

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-mono text-sage text-[13px] md:text-[16px] tracking-[0.2em] mb-14 drop-shadow-lg"
        >
          {CAFE.subTagline}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center gap-6"
        >
          <motion.a 
            variants={fadeUp}
            href="#reserve" 
            className="group relative overflow-hidden bg-rust text-cream font-mono text-[11px] md:text-[13px] uppercase tracking-[0.15em] px-10 py-5 rounded-full shadow-[0_10px_30px_rgba(184,81,42,0.3)] transition-shadow hover:shadow-[0_15px_40px_rgba(184,81,42,0.5)]"
            data-hover
          >
            <span className="relative z-10 flex items-center">
              Reserve a Table <span className="ml-3 group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 bg-clay w-full h-full [clip-path:polygon(0_0,0_100%,0_100%,0_0)] group-hover:[clip-path:polygon(0_0,0_100%,100%_100%,100%_0)] transition-[clip-path] duration-500 ease-out" />
          </motion.a>
          
          <motion.a 
            variants={fadeUp}
            href="#menu" 
            className="group relative bg-transparent border border-cream/30 text-cream font-mono text-[11px] md:text-[13px] uppercase tracking-[0.15em] px-10 py-5 rounded-full hover:bg-cream/10 hover:border-cream/50 transition-all font-medium"
            data-hover
          >
            View Menu <span className="ml-3 group-hover:translate-y-1 inline-block transition-transform">↓</span>
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom HUD */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 w-full px-6 md:px-12 lg:px-24 flex justify-between items-end z-20 pointer-events-none"
      >
        <div className="font-mono text-sage text-[10px] md:text-[11px] flex items-center space-x-2 bg-espresso/50 px-3 py-1.5 rounded-full backdrop-blur-sm border border-cream/5">
          <svg className="w-4 h-4 text-rust" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
          <span>{CAFE.rating.toFixed(1)} · {CAFE.reviewCount} Reviews</span>
        </div>
        
        <div className="flex flex-col items-center gap-3 pr-6 md:pr-0">
          <div className="w-[1px] h-[40px] bg-gradient-to-b from-cream to-transparent relative overflow-hidden">
            <div className="absolute top-0 w-full h-[15px] bg-cream animate-[floatUp_2s_infinite]" />
          </div>
          <span className="font-mono text-sage text-[9px] uppercase tracking-[0.2em] transform rotate-180" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        </div>
      </motion.div>
    </section>
  );
}
