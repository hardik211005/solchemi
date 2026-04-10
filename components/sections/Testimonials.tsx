'use client'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeUp, stagger } from '@/lib/animations';
import { REVIEWS } from '@/lib/data';

// Custom SVG Star so we don't use emojis
const Star = () => (
  <svg className="w-4 h-4 text-rust" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

export default function Testimonials() {
  const quoteRef = useRef(null);
  const isQuoteInView = useInView(quoteRef, { once: true, margin: '-20% 0px' });
  
  const cardsRef = useRef(null);
  const isCardsInView = useInView(cardsRef, { once: true, margin: '-10% 0px' });

  return (
    <section id="testimonials" className="bg-bone py-32 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto max-w-6xl">
        
        {/* Main Pull Quote */}
        <div ref={quoteRef} className="text-center mb-24 flex flex-col items-center">
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={isQuoteInView ? { clipPath: 'inset(0 0% 0 0)' } : { clipPath: 'inset(0 100% 0 0)' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-cormorant italic text-[40px] md:text-[56px] lg:text-[64px] text-rust leading-tight max-w-[800px] mx-auto mb-8">
              "The place has a very calming energy and the staff is super warm."
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={isQuoteInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-mono text-sage text-[12px] tracking-widest uppercase flex items-center space-x-2"
          >
            <span>— GOOGLE REVIEW</span>
            <span className="flex items-center space-x-1 pl-2 border-l border-sage/30">
              <Star /> 5.0
            </span>
          </motion.div>
        </div>

        {/* Reviews Grid */}
        <motion.div
          ref={cardsRef}
          variants={stagger}
          initial="hidden"
          animate={isCardsInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {REVIEWS.slice(1).map((review, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-cream border border-clay/30 rounded-[2px] p-8 transition-all duration-400 hover:border-rust hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(26,10,4,0.08)] flex flex-col h-full"
            >
              <div className="flex space-x-1 mb-6">
                <Star /><Star /><Star /><Star /><Star />
              </div>
              <p className="font-lora italic text-[18px] text-ink/80 leading-relaxed mb-8 flex-grow">
                "{review.text}"
              </p>
              <div className="font-mono text-sage text-[10px] tracking-widest uppercase">
                — {review.author} · GOOGLE MAPS
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Global Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isCardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center"
        >
          <div className="bg-cream/50 inline-flex items-center space-x-4 border border-clay/20 rounded-full px-6 py-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <div className="font-mono text-[11px] text-ink flex items-center space-x-2 tracking-widest">
              <span>5.0</span>
              <span className="text-sage">·</span>
              <span>32 REVIEWS</span>
              <span className="text-sage">·</span>
              <a href="#" className="text-rust hover:underline">See all on Google Maps →</a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
