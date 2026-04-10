import { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }
};

export const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.12 } }
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export const cardHover: Variants = {
  rest: { y: 0, boxShadow: "0 2px 8px rgba(26,10,4,0.08)" },
  hover: { y: -8, boxShadow: "0 20px 40px rgba(26,10,4,0.18)", transition: { duration: 0.4 } }
};

export const charReveal: Variants = {
  hidden: { opacity: 0, y: 100, skewY: 8 },
  visible: { opacity: 1, y: 0, skewY: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};
