import { motion } from "framer-motion";

export default function FloatingWindowsSection() {
  const windows = [
    {
      id: 1,
      title: "Creative Workspace",
      text: "A futuristic layer where you can design, edit and create intelligently.",
    },
    {
      id: 2,
      title: "Vision Panel",
      text: "A transparent spatial window that responds to movement & light.",
    },
    {
      id: 3,
      title: "System Dashboard",
      text: "Your controls, beautifully redesigned for spatial computing.",
    },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-main text-4xl md:text-5xl font-extrabold tracking-tight"
        >
          Floating Windows
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="text-soft mt-3 text-lg max-w-xl mx-auto"
        >
          A smart, minimal, depth-aware window system inspired by VisionOS.
        </motion.p>

        {/* Floating Stack */}
        <div className="relative mt-16 perspective floating-stack">
          {windows.map((win, i) => {
            const offset = (i - 1) * 40; // center alignment

            return (
              <motion.div
                key={win.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{
                  transform: `translateY(${offset}px)`,
                  zIndex: 10 - i,
                }}
                whileHover={{
                  scale: 1.03,
                  rotateX: 6,
                  rotateY: 6,
                  boxShadow: "0 30px 60px rgba(0,0,0,0.18)",
                }}
                className="
                  floating-window window-depth floating-card
                  px-6 py-7 md:px-8 md:py-10 w-[90%] md:w-[70%] mx-auto
                "
              >
                {/* Shine Layer */}
                <div className="glass-shine absolute inset-0 rounded-2xl pointer-events-none" />

                <h3 className="text-main text-2xl font-bold mb-2">
                  {win.title}
                </h3>
                <p className="text-soft text-base leading-relaxed">
                  {win.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
