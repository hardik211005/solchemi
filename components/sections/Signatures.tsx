'use client'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeUp, stagger } from '@/lib/animations';
import Image from 'next/image';

const SIGNATURES = [
  {
    tag: 'SIGNATURE DISH',
    title: 'Pesto Mushroom Tortizza',
    desc: "Lighter than pizza. Bolder than a flatbread. A chef's obsession that regulars order every visit.",
    badge: 'MUST TRY',
    image: 'https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?q=80&w=800&auto=format&fit=crop'
  },
  {
    tag: 'SIGNATURE DRINK',
    title: 'Solchemi Latte',
    desc: "House-crafted, deeply comforting. The drink that turns first-timers into regulars.",
    badge: 'HOUSE SPECIAL',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop'
  },
  {
    tag: 'FAN FAVOURITE',
    title: 'Cloud Eggs',
    desc: "Airy, pillowy, impossibly good. The internet found out. Now you know too.",
    badge: 'CROWD FAVOURITE',
    image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Signatures() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section id="signatures" className="bg-espresso pt-32 pb-40 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto">
        <div className="mb-16">
          <div className="font-mono text-rust text-[11px] mb-4 uppercase tracking-widest">
            · WHAT WE'RE KNOWN FOR ·
          </div>
          <h2 className="font-cormorant italic text-[48px] md:text-[56px] text-cream">
            Crafted with intention.
          </h2>
        </div>

        <motion.div 
          ref={ref}
          variants={stagger}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {SIGNATURES.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group bg-white/5 border border-cream/10 backdrop-blur-md overflow-hidden rounded-[4px] transition-all duration-400 hover:border-rust hover:bg-rust/10 flex flex-col h-full"
            >
              <div className="w-full h-48 relative overflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-80 group-hover:opacity-100" />
              </div>
              <div className="p-8 md:p-10 flex border-t border-cream/10 flex-col flex-grow">
                <div className="font-mono text-rust group-hover:text-amber transition-colors text-[10px] uppercase tracking-[0.15em] mb-4">
                  {item.tag}
                </div>
                <h3 className="font-cormorant italic text-[32px] text-cream mb-4 leading-[1.2]">
                  {item.title}
                </h3>
                <p className="font-lora text-[16px] text-cream/70 mb-8 flex-grow">
                  {item.desc}
                </p>
                <div>
                  <span className="inline-block px-3 py-1 bg-rust/20 text-rust font-mono text-[10px] uppercase tracking-widest rounded-full">
                    {item.badge}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
