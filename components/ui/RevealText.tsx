'use client'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { charReveal, stagger } from '@/lib/animations';

export default function RevealText({ text, className }: { text: string, className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  
  // Split into words so we can stagger the words, or we can use charReveal per word.
  const words = text.split(' ');

  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`inline-flex flex-wrap overflow-hidden ${className || ''}`}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block mr-3 overflow-hidden">
          <motion.span variants={charReveal} className="inline-block pb-2">
            {word}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
