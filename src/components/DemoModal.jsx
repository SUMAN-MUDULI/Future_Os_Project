import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

/**
 * DemoModal.jsx
 *
 * A premium Apple-style modal window with glassmorphism.
 * - Scales into view
 * - Blurred background overlay
 * - Supports images or custom JSX content
 * - Escape key closes modal
 */

export default function DemoModal({ isOpen, onClose, content }) {
  // Close on ESC
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            onClick={onClose}
            key="backdrop"
            className="
              fixed inset-0 bg-black/60 backdrop-blur-sm z-40
              cursor-pointer
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* MODAL */}
          <motion.div
            key="modal"
            className="
              fixed inset-0 z-50 flex items-center justify-center p-6
            "
            initial={{ opacity: 0, scale: 0.85, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 60 }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 120,
              damping: 20,
            }}
          >
            <div
              className="
                glass rounded-3xl shadow-soft border border-white/20
                max-w-3xl w-full overflow-hidden
                backdrop-blur-2xl bg-white/10
              "
            >
              {/* HEADER BAR */}
              <div
                className="
                  flex items-center justify-between px-6 py-4
                  border-b border-white/20
                "
              >
                <h3 className="text-white text-lg font-semibold">Demo Preview</h3>

                <button
                  onClick={onClose}
                  className="
                    text-white/70 hover:text-white
                    text-xl font-bold tracking-wider
                  "
                >
                  ✕
                </button>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                {typeof content === "string" ? (
                  <img
                    src={content}
                    alt="Demo"
                    className="w-full h-auto rounded-xl shadow-soft"
                  />
                ) : (
                  content
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
