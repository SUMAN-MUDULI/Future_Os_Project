import { motion } from "framer-motion";
import Button from "./ui/Button";
import IconBadge from "./ui/IconBadge";


export default function FutureStudio() {
  return (
    <section id="studioTools" className="py-24 relative">
      {/* ambient glow */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-purple-500/20 blur-[180px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 relative z-10">
        
        {/* LEFT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-3xl border border-white/10 shadow-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-3xl font-semibold text-main">Future Studio</h3>
            <IconBadge icon="🎨" />
          </div>

          <p className="text-main/70 mb-6 leading-relaxed">
            AI-powered design studio for creators. Generate posters, thumbnails,
            anime images, prompts, short videos & more using our FutureOS tools.
          </p>

          {/* canvas preview */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 backdrop-blur-md">
            <div className="w-full h-48 rounded-xl bg-gradient-to-br from-purple-600/10 to-blue-500/10 border border-white/10 flex items-center justify-center text-main/60">
              Studio Canvas Preview
            </div>
          </div>

          <div className="flex gap-4">
            <Button variant="primary">Open Studio</Button>
            <Button variant="outline">Docs</Button>
          </div>
        </motion.div>

        {/* RIGHT FEATURES */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-5"
        >
          {[
            {
              t: "AI Image Generation",
              d: "One-click anime, realistic, vector & cinematic styles.",
            },
            {
              t: "Video Auto-Clips",
              d: "Auto captions, transitions, templates and export presets.",
            },
            {
              t: "Prompt Builder",
              d: "Generate optimized prompts for branding, reels and ads.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/6 border border-white/10 backdrop-blur-lg shadow-xl"
            >
              <h4 className="font-semibold text-main">{f.t}</h4>
              <p className="text-main/70 text-sm mt-2 leading-relaxed">
                {f.d}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
