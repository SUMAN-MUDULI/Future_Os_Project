import { motion } from "framer-motion";

export default function StudioSection() {
  return (
    <section id="studio" className="py-32">
      <div className="container-max">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-main text-4xl font-semibold mb-12"
        >
          Future <span className="text-accent">Studio</span>
        </motion.h2>

        {/* Main Studio Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="
            studio-panel glass shadow-glow
            mx-auto rounded-3xl p-8 
            flex flex-col md:flex-row gap-10
          "
        >

          {/* Left Tools */}
          <div className="flex flex-col gap-4 w-full md:w-1/4">
            {TOOLS.map((tool, i) => (
              <motion.button
                key={tool.label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className={`
                  studio-tool glass
                  ${i === 0 ? "tool-active" : ""}
                `}
              >
                <span className="text-2xl">{tool.icon}</span>
                <span className="text-main text-sm font-medium">
                  {tool.label}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Main Canvas */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            className="studio-canvas glass shadow-glow flex-1 relative"
          >
            {/* Fake placeholder artwork */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="studio-placeholder"
              >
                🎨 Start Creating
              </motion.div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}

const TOOLS = [
  { icon: "✨", label: "Effects" },
  { icon: "🖼️", label: "Images" },
  { icon: "🎞️", label: "Animation" },
  { icon: "🎤", label: "Voiceover" },
  { icon: "⚙️", label: "Settings" },
];
