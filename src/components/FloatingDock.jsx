import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

/* --- Main Dock Component --- */
export default function FloatingDock({ apps, onOpenLauncher }) {
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div className="dock-wrapper">
      <div className="dock glass shadow-soft">
        {apps.map((app, i) => (
          <DockIcon
            key={app.id}
            app={app}
            index={i}
            hoverIndex={hoverIndex}
            setHoverIndex={setHoverIndex}
            onOpenLauncher={onOpenLauncher}
          />
        ))}
      </div>
    </div>
  );
}

/* --- Single Icon --- */
function DockIcon({ app, index, hoverIndex, setHoverIndex, onOpenLauncher }) {
  const isActive = hoverIndex === index;
  const isNear =
    hoverIndex !== null && Math.abs(hoverIndex - index) === 1;

  const bounce = () => {
    if (app.id === "launcher") {
      onOpenLauncher(true);
    } else if (app.onClick) {
      app.onClick();
    } else if (app.href) {
      window.location.href = app.href;
    }
  };

  return (
    <motion.div
      className="dock-icon"
      onMouseEnter={() => setHoverIndex(index)}
      onMouseLeave={() => setHoverIndex(null)}
      animate={{
        y: isActive ? -18 : isNear ? -10 : 0,
        scale: isActive ? 1.25 : isNear ? 1.12 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 16,
      }}
    >
      <div
        className="dock-icon-inner"
        onClick={bounce}
      >
        <span className="text-2xl">{app.icon}</span>
      </div>

      <span className="dock-label">{app.label}</span>
    </motion.div>
  );
}
