'use client'
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const ART_IMAGES = [
  "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=500&h=650&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?q=80&w=500&h=650&auto=format&fit=crop",
];

const Panel = ({ index, label, title, body, bgClass, textClass, note, image, marqueeImages }: any) => {
  const panelRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  
  const contentRef = useRef(null);
  const isInView = useInView(contentRef, { once: true, margin: '-20% 0px' });

  return (
    <div ref={panelRef} className={`relative w-full min-h-screen flex items-center ${bgClass} py-32 px-6 md:px-12 lg:px-24 overflow-hidden`}>
      {/* Background Number Parallax */}
      <motion.div 
        style={{ y, color: bgClass.includes('espresso') ? 'rgba(247,242,232,0.05)' : 'rgba(237,230,211,0.6)' }}
        className="absolute top-[20%] -left-10 md:left-10 font-cormorant text-[150px] md:text-[240px] font-thin leading-none opacity-40 select-none pointer-events-none z-0"
      >
        0{index}
      </motion.div>

      {/* Infinite Scroll Image Marquee (Background) */}
      {marqueeImages && (
        <div className={`absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden flex z-0 pointer-events-none ${bgClass.includes('espresso') ? 'mix-blend-screen opacity-20' : 'mix-blend-multiply opacity-10'}`}>
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 45 }}
            className="flex w-max gap-6 px-3"
          >
            {[...marqueeImages, ...marqueeImages].map((src, i) => (
              <div key={i} className="relative w-[280px] md:w-[350px] lg:w-[450px] h-[350px] md:h-[450px] lg:h-[550px] overflow-hidden rounded-md border border-cream/5 shadow-xl">
                <Image 
                  src={src} 
                  alt="" 
                  fill 
                  className="object-cover grayscale" 
                  sizes="(max-width: 768px) 280px, (max-width: 1024px) 350px, 450px"
                />
              </div>
            ))}
          </motion.div>
        </div>
      )}

      <div ref={contentRef} className="container mx-auto relative z-10">
        <div className={`flex flex-col md:flex-row gap-16 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className={`font-mono text-[11px] uppercase tracking-widest mb-6 ${bgClass.includes('espresso') ? 'text-rust' : 'text-sage'}`}>
              {label}
            </div>
            <h2 className={`font-cormorant text-[48px] md:text-[64px] leading-[1.1] mb-8 ${textClass}`}>
              {title}
            </h2>
            <div className={`font-lora text-[18px] flex items-center gap-4 ${bgClass.includes('espresso') ? 'text-cream/80' : 'text-ink/80'}`}>
              <span className="w-8 h-[1px] bg-rust"></span>
              {body}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 flex justify-center relative"
          >
            {note && (
              <div className="font-cormorant italic text-[36px] text-rust max-w-sm text-center md:text-right px-4 border-l border-rust/30 p-8 bg-espresso/40 backdrop-blur-sm rounded-md shadow-2xl">
                {note}
              </div>
            )}
            {image && (
              <div className="w-full max-w-sm aspect-[4/5] relative border border-rust/10 bg-mist/50 p-2 shadow-2xl group overflow-hidden">
                <div className="w-full h-full relative overflow-hidden bg-ink/10">
                  <Image src={image} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
                </div>
              </div>
            )}
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default function Experience() {
  return (
    <section id="experience" className="bg-cream border-t border-clay/10">
      <Panel 
        index={1}
        bgClass="bg-cream"
        textClass="text-ink"
        label="WORK FROM HERE"
        title="Your office for the afternoon."
        body="WiFi ready · No time pressure · Calm background music"
        image="https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800&auto=format&fit=crop"
      />
      <Panel 
        index={2}
        bgClass="bg-espresso"
        textClass="text-cream"
        label="ART & EVENTS"
        title="We host artists, thinkers & makers."
        body="Live meetups · Exhibitions · Creative evenings"
        note="Where art lives between the coffee cups."
      />
      <Panel 
        index={3}
        bgClass="bg-cream"
        textClass="text-ink"
        label="COMMUNITY"
        title="Inclusive by design. Warm by nature."
        body="Women-owned · LGBTQ+ friendly · Everyone welcome"
        marqueeImages={ART_IMAGES}
      />
    </section>
  );
}
