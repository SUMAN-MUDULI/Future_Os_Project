import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative pt-40 pb-32 md:pt-48 md:pb-40 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[820px] h-[820px] rounded-full bg-[rgba(124,58,237,0.18)] blur-[140px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6 section-parallax">
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="
            text-4xl md:text-6xl font-extrabold text-main
            pb-4 tracking-tight leading-tight
            hero-title parallax-item
          "
        >
          Experience  
          <span className="bg-gradient-to-br from-purple-400 to-purple-600 bg-clip-text text-transparent neon">
            {" "}FutureOS
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: "easeOut" }}
          className="text-soft text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          A spatial computing interface that blends light, motion, and depth.
          Designed for creators, dreamers, and the next generation of digital explorers.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: "easeOut" }}
          className="flex items-center justify-center gap-5 mt-10 md:mt-12"
        >
          <button className="hero-btn-primary action-tap">
            Get Started
          </button>

          <a href="/#features" className="hero-btn-secondary action-tap">
            Explore Features
          </a>
        </motion.div>
      </div>

      {/* Floating Shapes (VisionOS Style) */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.35, ease: "easeOut" }}
        className="absolute top-20 left-10 w-28 h-28 rounded-3xl bg-[rgba(255,255,255,0.06)] backdrop-blur-xl border border-[rgba(255,255,255,0.15)] shadow-glow"
      />
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.25, delay: 0.45, ease: "easeOut" }}
        className="absolute bottom-24 right-10 w-24 h-24 rounded-3xl bg-[rgba(255,255,255,0.06)] backdrop-blur-xl border border-[rgba(255,255,255,0.15)] shadow-glow"
      />
    </section>
  );
}
