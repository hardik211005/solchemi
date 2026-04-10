'use client'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeLeft, fadeUp } from '@/lib/animations';
import { CAFE } from '@/lib/data';
import MarqueeBar from '@/components/ui/MarqueeBar';

import Image from 'next/image';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section id="about" className="bg-cream pt-24 md:pt-40 relative">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 mb-24 md:mb-40" ref={ref}>
        <div className="flex flex-col md:flex-row gap-16 lg:gap-32 items-center">
          
          {/* Left Text */}
          <motion.div 
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeLeft}
            className="w-full md:w-[55%]"
          >
            <div className="font-mono text-sage text-[11px] mb-6 uppercase tracking-widest">
              · OUR STORY ·
            </div>
            
            <h2 className="font-cormorant text-[40px] md:text-[56px] text-ink leading-[1.1] mb-8 pr-4">
              A corner of New Delhi
              <span className="block italic">that asks you to slow down.</span>
            </h2>
            
            <p className="font-lora text-[16px] md:text-[18px] text-ink/70 leading-relaxed max-w-md mb-10">
              Solchemi is tucked inside Shahpur Jat's creative district —
              a place where artists, writers, and wanderers come to think,
              create, and simply be. We are women-owned, LGBTQ+ friendly,
              and built on the belief that a good café changes a neighbourhood.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {CAFE.badges.map(badge => (
                <span key={badge} className="px-4 py-1.5 rounded-full bg-bone border border-rust/10 font-mono text-[10px] text-ink/80 tracking-widest uppercase">
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Floating Card */}
          <motion.div 
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeUp}
            className="w-full md:w-[45%] flex justify-center md:justify-end"
          >
            <motion.div 
              whileHover={{ rotate: 0, scale: 1.02 }}
              initial={{ rotate: -2 }}
              animate={{ rotate: -2 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-bone border border-clay w-full max-w-sm p-6 shadow-[0_30px_60px_rgba(26,10,4,0.12)] relative"
            >
              {/* Tape visual effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-sm -rotate-3 z-10" />
              
              <div className="w-full h-48 relative mb-6 border border-clay/10 bg-mist">
                <Image 
                  src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop" 
                  alt="Cozy cafe corner" 
                  fill 
                  className="object-cover"
                />
              </div>
              
              <h3 className="font-cormorant italic text-[24px] text-ink mb-4 leading-tight">
                "Looking for a quiet café<br/>to work from?"
              </h3>
              
              <p className="font-lora text-sage text-[16px] mb-8 pr-4">
                Solchemi is just 2 mins from Shahpur Jat Market. Come as you are.
              </p>
              
              <div className="font-mono text-rust text-[10px] tracking-widest">
                — FROM THE OWNER
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>

      <MarqueeBar text="GOOD COFFEE · CALM ENERGY · NO RUSH · ARTSY SPACE · WOMEN-OWNED · LGBTQ+ FRIENDLY · SHAHPUR JAT · SPECIALTY CAFÉ · WORK FROM HERE · " />
    </section>
  );
}
