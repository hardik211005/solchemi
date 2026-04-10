'use client'
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useState, useRef } from 'react';
import { Plus } from 'lucide-react';
import { MENU } from '@/lib/data';

const Category = ({ title, items }: { title: string, items: string[] | React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-ink/10 last:border-0 py-6">
      <button 
        className="w-full flex justify-between items-center text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-mono text-[13px] text-ink uppercase tracking-widest">
          {title}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-ink/60"
        >
          <Plus size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-6 pb-2 space-y-4">
              {Array.isArray(items) ? items.map((item, i) => (
                <div key={i} className="flex items-center justify-between font-lora text-[16px] md:text-[18px] text-ink/80">
                  <span className="shrink-0">{item}</span>
                  <div className="flex-grow mx-4 border-b border-dotted border-ink/20 opacity-50 relative top-[6px]"></div>
                  <span className="font-mono text-[10px] text-rust shrink-0 uppercase tracking-wider">₹ ~</span>
                </div>
              )) : items}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MenuSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  return (
    <section id="menu" className="bg-mist py-32 px-6 md:px-12 lg:px-24">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="font-cormorant italic text-[48px] md:text-[56px] text-ink mb-16"
        >
          The menu.
        </motion.h2>

        <div className="bg-bone/50 p-6 md:p-12 border border-ink/5">
          <Category title="☕ COFFEE & DRINKS" items={MENU.drinks} />
          <Category title="🍳 FOOD" items={MENU.food} />
          <Category 
            title="✨ HOUSE SPECIALS" 
            items={
              <div className="bg-rust/10 border border-rust/20 p-6 rounded-[2px] mt-2">
                <p className="font-cormorant italic text-[24px] text-rust">
                  "Can't decide? Ask for the Solchemi Special."
                </p>
              </div>
            } 
          />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a href="#" className="font-mono text-rust text-[12px] uppercase tracking-[0.15em] border-b border-rust pb-1 hover:text-clay hover:border-clay transition-colors" data-hover>
            Full menu PDF →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
