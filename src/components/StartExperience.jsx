import { motion } from "framer-motion";
import Button from "./ui/Button";


export default function StartExperience() {
  return (
    <section id="start" className="py-32 relative">
      {/* background glow */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] bg-purple-500/20 blur-[200px] rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-main"
        >
          Experience the Future
        </motion.h2>

        <p className="text-main/70 mt-4 text-lg">
          Dive into the immersive demo and see how FutureOS feels in motion.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" className="px-10 py-3">Try Live Demo</Button>
          <Button variant="outline" className="px-10 py-3">Contact Sales</Button>
        </div>
      </div>
    </section>
  );
}
