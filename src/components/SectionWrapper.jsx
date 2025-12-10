import { motion } from "framer-motion";

/**
 * SectionWrapper
 * Wrap any section to give it scroll-fade + small parallax on mouse move
 * Props:
 *  - children
 *  - id (optional)
 *  - className (optional)
 */
export default function SectionWrapper({ children, id, className = "" }) {
  const variant = {
    hidden: { opacity: 0, y: 28, scale: 0.995 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <motion.section
      id={id}
      className={`relative will-change-transform ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={variant}
    >
      {children}
    </motion.section>
  );
}
