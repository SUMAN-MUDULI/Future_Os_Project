import { motion } from "framer-motion";

export default function FeatureCards() {
  const features = [
    { icon: "🫧", title: "Spatial UI", desc: "Depth-aware floating windows with real parallax." },
    { icon: "🤖", title: "AI Tools", desc: "Generate images, prompts and videos instantly." },
    { icon: "☁️", title: "Secure Sync", desc: "Encrypted cloud storage with instant sync." },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-main mb-12">Core Features</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.04 }}
              className="p-7 rounded-3xl bg-white/8 backdrop-blur-xl border border-white/10 shadow-glow cursor-pointer transition"
            >
              {/* icon container */}
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl bg-gradient-to-br from-purple-600 to-blue-500 text-white shadow-glow">
                {f.icon}
              </div>

              <h4 className="text-xl font-semibold text-main">{f.title}</h4>
              <p className="text-main/70 mt-2 text-sm leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
