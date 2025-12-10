import { motion } from "framer-motion";
import IconBadge from "./ui/IconBadge";
import Button from "./ui/Button";
import { useScroll, useTransform } from "framer-motion";

/**
 * FeaturePanel.jsx
 *
 * This is a reusable Apple-style section panel:
 * - Big title
 * - Left or right aligned layout
 * - Smooth scroll animation
 * - Optional mockup image
 * - Optional icon
 * - Glass/blur card
 */

export default function FeaturePanel({
  
  title,
  description,
  icon = null,
  image = null,
  reverse = false,
}) {
const { scrollY } = useScroll(); 
const y2 = useTransform(scrollY, [0, 800], [0, -90]);

  return (
    <section className="relative py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className={`
          max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center
          ${reverse ? "md:flex-row-reverse" : ""}
        `}
      >
        {/* LEFT SIDE — TEXT CONTENT */}
        <div className="space-y-6">
          {/* ICON */}
          {icon && (
            <div className="text-5xl float-slow select-none">{icon}</div>
          )}

          {/* HEADING */}
          <h2 className="text-3xl sm:text-4xl font-semibold text-white leading-tight drop-shadow">
            {title}
          </h2>

          {/* DESCRIPTION */}
          <p className="text-lg text-white/80 max-w-lg">{description}</p>

          {/* CTA (optional future usage) */}
          <Button
            className="
              mt-4 px-6 py-3 rounded-xl glass text-white shadow-soft
              hover:bg-white/20 transition active:scale-95
            "
          >
            Learn More →
          </Button>
        </div>

        {/* RIGHT SIDE — IMAGE / MOCKUP */}
        <div className="relative flex justify-center md:justify-end">
          <motion.div
            className="
    rounded-3xl overflow-hidden shadow-soft 
    border border-white/20 backdrop-blur-xl glass parallax-item
  "
            style={{
              width: "100%",
              maxWidth: "420px",
              height: "260px",
              y: y2, // auto parallax movement
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            {image ? (
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/60 text-xl">
                ( Mockup )
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
