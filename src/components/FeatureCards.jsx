import { motion } from "framer-motion";
import IconBadge from "./ui/IconBadge";

export default function FeatureCards() {
  const features = [
    { id: 1, title: "Spatial UI", desc: "Depth-aware windows and gestures.", icon: "🫧" },
    { id: 2, title: "AI Tools", desc: "Auto prompts, images and content flows.", icon: "🤖" },
    { id: 3, title: "Secure Cloud", desc: "Encrypted sync across devices.", icon: "☁️" },
  ];

  return (
    <section id="features" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-main mb-8">Core Features</h2>

        <motion.div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6" initial="hidden" whileInView="show" viewport={{once:true}}>
          {features.map((f, i) => (
            <motion.div
              key={f.id}
              className="feature-card p-6 rounded-2xl bg-black/5 dark:bg-white/3 border border-white/6 backdrop-blur-md"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-600 to-blue-500 text-white shadow-glow">
                  <span className="text-2xl">{f.icon}</span>
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-main">{f.title}</h4>
                  <p className="text-main/70 text-sm mt-1">{f.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
