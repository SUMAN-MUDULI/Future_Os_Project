import { motion, AnimatePresence } from "framer-motion";

export default function AppLauncherPro({ open, onClose, apps }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* PANEL */}
          <motion.div
            className="app-launcher glass shadow-soft"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", stiffness: 140, damping: 18 }}
          >
            <h2 className="launcher-title">All Apps</h2>

            <div className="launcher-grid">
              {apps.map((app, i) => (
                <LauncherIcon key={app.id} app={app} i={i} onClose={onClose} />
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------
   Single Launcher Icon
--------------------------------- */
function LauncherIcon({ app, i, onClose }) {
  const doAction = () => {
    onClose();
    setTimeout(() => {
      if (app.onClick) {
        app.onClick();
      } else if (app.href) {
        window.location.href = app.href;
      }
    }, 280);
  };

  return (
    <motion.div
      className="launcher-app"
      style={{ animationDelay: `${i * 0.05}s` }}
      whileHover={{ scale: 1.15, y: -6 }}
      whileTap={{ scale: 0.92 }}
      onClick={doAction}
    >
      <motion.div
        className="launcher-icon"
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.05 }}
      >
        {app.icon}
      </motion.div>
      <div className="launcher-label">{app.label}</div>
    </motion.div>
  );
}
