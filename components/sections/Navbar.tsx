'use client'
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 80);
    });
  }, [scrollY]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const links = ['Menu', 'Experience', 'Visit'];

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-6 md:px-12 lg:px-24 py-6 flex justify-between items-center ${
          isScrolled ? 'bg-[#1A0A04]/90 backdrop-blur-md border-b border-cream/10 py-4' : 'bg-transparent'
        }`}
      >
        <div className="font-mono text-[13px] tracking-[0.2em] text-cream uppercase relative animate-[breathe_4s_infinite]">
          Solchemi
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="font-cormorant italic text-[20px] text-cream/70 hover:text-cream transition-colors" data-hover>
              {link}
            </a>
          ))}
          <a href="#reserve" className="bg-rust text-cream font-mono text-[11px] tracking-[0.1em] uppercase px-6 py-2.5 rounded-full hover:bg-clay transition-colors" data-hover>
            Reserve
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-cream" onClick={() => setIsOpen(true)}>
          <Menu size={24} />
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-espresso flex flex-col items-center justify-center space-y-8"
          >
            <button className="absolute top-6 right-6 text-cream" onClick={() => setIsOpen(false)}>
              <X size={28} />
            </button>
            {links.map(link => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                onClick={() => setIsOpen(false)}
                className="font-cormorant italic text-5xl text-cream"
              >
                {link}
              </a>
            ))}
            <a 
              href="#reserve" 
              onClick={() => setIsOpen(false)}
              className="bg-rust text-cream font-mono text-[13px] tracking-[0.1em] uppercase mt-8 px-8 py-4 rounded-full"
            >
              Reserve a Table
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
