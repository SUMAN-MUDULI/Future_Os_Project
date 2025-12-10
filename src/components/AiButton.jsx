import { motion } from "framer-motion";

export default function AiButton({ onOpen }) {
  return (
    <motion.div
      onClick={onOpen}
      className="
        fixed bottom-20 right-8 
        w-16 h-16 
        rounded-full 
        backdrop-blur-xl 
        bg-white/10 dark:bg-white/5
        border border-white/20 
        shadow-2xl 
        cursor-pointer 
        flex items-center justify-center
        z-50
      "
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* GLOW PULSE */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            "0 0 20px rgba(140, 120, 255, 0.4)",
            "0 0 40px rgba(140, 120, 255, 0.8)",
            "0 0 20px rgba(140, 120, 255, 0.4)"
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* INNER ORB */}
      <motion.div
        className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [1, 0.7, 1]
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
