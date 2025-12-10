import { motion } from "framer-motion";
import { useRef } from "react";

/**
 * SpatialAudio.jsx
 * VisionOS 3D Spatial Audio Wave Simulation
 */

export default function SpatialAudio({
  title = "Spatial Audio Engine",
  subtitle = "Sound that moves with you — FutureOS spatial wave system.",
  icon = "🔊",
}) {
  const ref = useRef(null);

  return (
    <div
      ref={ref}
      className="spatial-audio-wrapper relative w-full flex flex-col items-center py-24"
    >
      {/* WAVES */}
      <div className="relative w-[280px] h-[280px] flex items-center justify-center">
        <WaveCircle delay={0} size="100%" />
        <WaveCircle delay={0.5} size="78%" />
        <WaveCircle delay={0.9} size="56%" />
        <WaveCircle delay={1.3} size="34%" />
        <WaveCircle delay={1.6} size="20%" />

        {/* ICON */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 14 }}
          viewport={{ once: true }}
          className="
            w-16 h-16 flex items-center justify-center text-3xl
            rounded-2xl glass shadow-soft text-accent 
          "
        >
          {icon}
        </motion.div>
      </div>

      {/* TEXT */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="mt-10 text-center max-w-lg"
      >
        <h3 className="text-main text-3xl font-semibold">{title}</h3>
        <p className="text-soft mt-2 leading-relaxed">{subtitle}</p>
      </motion.div>
    </div>
  );
}

/* WAVE CIRCLE COMPONENT */
function WaveCircle({ delay = 0, size = "100%" }) {
  return (
    <motion.div
      initial={{ opacity: 0.3, scale: 0.75 }}
      animate={{ opacity: 0.04, scale: 1.25 }}
      transition={{
        repeat: Infinity,
        duration: 3.6,
        ease: "easeOut",
        delay,
      }}
      className="absolute rounded-full spatial-audio-wave"
      style={{ width: size, height: size }}
    />
  );
}
