'use client'
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (hidden) setHidden(false);
    };
    
    // Add event listeners on client
    const handleMouseLeave = () => setHidden(true);
    
    // Using event delegation to capture hover state
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button') || target.closest('[data-hover]')) {
        setHovered(true);
      }
    };
    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a') || target.closest('button') || target.closest('[data-hover]')) {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hidden]);

  if (typeof window === 'undefined') return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      animate={{
        x: pos.x - (hovered ? 20 : 4),
        y: pos.y - (hovered ? 20 : 4),
        width: hovered ? 40 : 8,
        height: hovered ? 40 : 8,
        backgroundColor: hovered ? 'transparent' : '#F7F2E8',
        border: hovered ? '1.5px solid #F7F2E8' : 'none',
        borderRadius: '50%',
        opacity: hidden ? 0 : 1,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    />
  );
}
