// src/components/AppGridSection.jsx
import { useState } from "react";
import { motion } from "framer-motion";

const APPS = [
  { id: "camera", label: "Camera", icon: "📷", action: "open_camera" },
  { id: "cameraPro", label: "Camera Pro", icon: "🎥", href: "/camera-pro" },

  { id: "studio", label: "Studio", icon: "🎨", action: "open_studio" },
  { id: "browser", label: "Browser", icon: "🌐", action: "open_browser" },
  { id: "gallery", label: "Gallery", icon: "🖼️", action: "open_gallery" },
  { id: "music", label: "Music", icon: "🎵", action: "open_music" ,},
  { id: "search", label: "Search", icon: "🔍", action: "open_search" },
  { id: "notes", label: "Notes", icon: "📝", action: "open_notes" },
  { id: "settings", label: "Settings", icon: "⚙️", action: "open_settings" },
];

export default function AppGridSection() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const gx = (e.clientX - rect.left) / rect.width - 0.5;
    const gy = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: gx, y: gy });
  };
  const onLeave = () => setParallax({ x: 0, y: 0 });

  const openApp = (action, payload = {}) => {
    window.dispatchEvent(
      new CustomEvent("future:openApp", { detail: { action, payload } })
    );
  };


  return (
    <section id="apps" className="py-20 md:py-28">
      <div
        className="appgrid-container max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 md:gap-10 px-6"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ ["--gx"]: parallax.x, ["--gy"]: parallax.y }}
      >
        {APPS.map((app, i) => (
          <motion.button
            key={app.id}
            onClick={() => openApp(app.action)}
            className="app-tile group relative cursor-pointer rounded-[18px] overflow-hidden"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.45 }}
          >
            <div
              className="tile-inner glass p-6 flex flex-col items-center justify-center"
              style={{
                transform: `rotateX(${parallax.y * 6}deg) rotateY(${-parallax.x * 6}deg)`,
              }}
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl">
                {app.icon}
              </div>
              <p className="mt-3 text-sm text-main font-medium text-center">
                {app.label}
              </p>
            </div>

            {/* hover ring */}
            <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-full h-full rounded-[18px] ring-effect" />
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}


/* ===================
   App Tile Component
   =================== */
function AppTile({ app, index }) {
  // subtle staggered parallax factor per tile
  const depth = (index % 4) + 1; // 1..4
  const offset = depth * 6; // px shift
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // read container-level pointer (CSS vars set by parent)
  const gx = typeof window !== "undefined" ? getComputedStyle(document.documentElement).getPropertyValue("--gx") : 0;
  // fallback won't be perfect for SSR — it's fine

  // transforms using framer-motion friendly values (we'll animate hover and tap)
  const tiltX = useTransform(x, (v) => `${v / (12 / depth)}deg`);
  const tiltY = useTransform(y, (v) => `${v / (12 / depth)}deg`);
  // simple inline style on motion.div will use CSS var offsets via style attribute

  // motion variants
  const variants = {
    initial: { opacity: 0, y: 8 },
    enter: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.5 } }),
    hover: { scale: 1.06, zIndex: 40, transition: { type: "spring", stiffness: 300, damping: 20 } },
    tap: { scale: 0.98 },
  };

  return (
    <motion.button
      className="app-tile relative group"
      custom={index}
      initial="initial"
      animate="enter"
      whileHover="hover"
      whileTap="tap"
      variants={variants}
      style={{
        // CSS variables used for continuous subtle parallax (uses container --gx/--gy)
        transform: `translateZ(${depth * 6}px)`,
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        x.set(e.clientX - cx);
        y.set(e.clientY - cy);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      aria-label={app.title}
    >
      <div className="tile-inner glass rounded-2xl p-4 flex flex-col items-center gap-3 justify-center">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl tile-icon">
          {app.icon}
        </div>
        <div className="text-sm text-main text-center font-medium">{app.title}</div>
      </div>

      {/* decorative floating ring */}
      <div className="absolute -inset-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-full h-full rounded-2xl ring-effect" />
      </div>
    </motion.button>
  );
}
