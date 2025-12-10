import { motion, useTransform, useViewportScroll } from "framer-motion";

export default function ParallaxEnvironment() {
  const { scrollY } = useViewportScroll();

  const y1 = useTransform(scrollY, [0, 800], [0, -80]);   // Back layer slow
  const y2 = useTransform(scrollY, [0, 800], [0, -150]);  // Middle depth
  const y3 = useTransform(scrollY, [0, 800], [0, -250]);  // Front glow depth

  return (
    <>
      {/* BACK LAYER */}
      <motion.div
        style={{ y: y1 }}
        className="absolute inset-0 -z-30 opacity-40"
      >
        <div className="w-full h-full bg-gradient-to-b from-purple-900/30 to-black/20 blur-3xl"></div>
      </motion.div>

      {/* MIDDLE PARTICLES */}
      <motion.div
        style={{ y: y2 }}
        className="absolute inset-0 -z-20 opacity-30"
      >
        <div className="w-full h-full bg-[url('/particles.png')] bg-cover bg-center"></div>
      </motion.div>

      {/* FRONT BLOOM GLOW */}
      <motion.div
        style={{ y: y3 }}
        className="absolute inset-x-0 top-10 -z-10 opacity-50"
      >
        <div className="w-full h-[500px] bg-gradient-to-r from-purple-500/10 via-fuchsia-400/15 to-purple-500/10 blur-[120px]"></div>
      </motion.div>
    </>
  );
}
