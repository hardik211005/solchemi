'use client'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Visit() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section id="visit" className="bg-espresso relative z-10">
      <div className="flex flex-col lg:flex-row">
        
        {/* Left Info Panel */}
        <div className="w-full lg:w-1/2 py-32 px-6 md:px-12 lg:px-24 flex flex-col justify-center">
          <motion.div 
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-cormorant italic text-[56px] md:text-[72px] text-cream mb-12">
              Come find us.
            </h2>

            <div className="font-mono text-sage text-[13px] leading-loose tracking-widest mb-10 uppercase">
              110, Fashion Hub Street<br/>
              Behind UCO Bank, Shahpur Jat<br/>
              Siri Fort, New Delhi — 110049
            </div>

            <div className="w-[60px] h-[1px] bg-rust mb-10"></div>

            <div className="grid grid-cols-2 gap-4 font-mono text-[12px] tracking-widest text-cream/80 mb-6 max-w-sm">
              <div>MON – SAT</div>
              <div>11:00 AM – 8:30 PM</div>
              <div>SUNDAY</div>
              <div className="text-rust">Closed</div>
            </div>

            <div className="font-mono text-clay text-[10px] tracking-widest mb-16">
              "2 mins walk from Shahpur Jat Market"
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#reserve" className="bg-rust text-cream font-mono text-[11px] uppercase tracking-[0.1em] px-8 py-3.5 rounded-full hover:bg-clay transition-colors" data-hover>
                Reserve a Table →
              </a>
              <a href="https://instagram.com/solchemi" target="_blank" rel="noreferrer" className="bg-transparent border border-cream/20 text-cream font-mono text-[11px] uppercase tracking-[0.1em] px-8 py-3.5 rounded-full hover:border-cream/50 transition-colors" data-hover>
                View on Instagram ↗
              </a>
              <a href="#directions" className="bg-transparent border border-sage/40 text-sage font-mono text-[11px] uppercase tracking-[0.1em] px-8 py-3.5 rounded-full hover:text-cream hover:border-cream/40 transition-colors" data-hover>
                Get Directions ↗
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Map Panel */}
        <div className="w-full lg:w-1/2 min-h-[50vh] lg:min-h-screen relative p-6 md:p-12 lg:p-0 flex items-center justify-center lg:items-stretch lg:justify-end border-l border-rust/10">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="w-full h-full lg:p-12 xl:p-16"
          >
            <div className="w-full h-full rounded-[12px] overflow-hidden border border-cream/5 bg-ink shadow-2xl relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14016.920556214041!2d77.20173699742615!3d28.539828695026638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce21262dceab3%3A0x7d9df0d0d4da565c!2sShahpur%20Jat%2C%20Siri%20Fort%2C%20New%20Delhi%2C%20Delhi%20110049!5e0!3m2!1sen!2sin!4v1714902319022!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full grayscale-[20%] sepia-[10%] opacity-90 transition-all hover:grayscale-0" 
                style={{ border: 0, pointerEvents: 'auto' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}
