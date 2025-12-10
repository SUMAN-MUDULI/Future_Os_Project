import { motion } from "framer-motion";

export default function Testimonials() {
  const data = [
    {
      name: "Rina",
      role: "Content Creator",
      text: "FutureOS is the most beautiful UI experience I’ve ever used — everything feels alive.",
    },
    {
      name: "Aman",
      role: "Founder",
      text: "The glass UI and animations look just like VisionOS. Unreal quality!",
    },
  ];

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-main mb-12">What People Say</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {data.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.18 }}
              className="glass p-7 rounded-3xl border border-white/10 shadow-xl backdrop-blur-xl text-left"
            >
              <p className="text-main/80 italic leading-relaxed">“{t.text}”</p>

              <div className="mt-6 flex items-center justify-between">
                <div>
                  <h4 className="text-main font-semibold">{t.name}</h4>
                  <p className="text-main/70 text-sm">{t.role}</p>
                </div>
                <div className="text-yellow-400 text-lg">★★★★★</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
