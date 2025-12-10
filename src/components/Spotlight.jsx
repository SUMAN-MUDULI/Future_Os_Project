import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Spotlight({ items = [], isOpen, onClose }) {
  const [query, setQuery] = useState("");

  // Filter search results
  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  // Close on ESC  
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* SPOTLIGHT PANEL */}
          <motion.div
            className="spotlight glass shadow-soft"
            initial={{ opacity: 0, scale: 0.84, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.84, y: 30 }}
            transition={{ type: "spring", stiffness: 160, damping: 18 }}
          >
            {/* INPUT */}
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FutureOS…"
              className="spotlight-input"
            />

            {/* RESULTS LIST */}
            <div className="spotlight-results spotlight-scroll">
              {filtered.length === 0 ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  className="text-soft text-center py-6"
                >
                  No results found.
                </motion.p>
              ) : (
                filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a
                      href={item.href || "#"}
                      className="spotlight-item"
                      onClick={onClose}
                    >
                      {/* ICON */}
                      <span className="spotlight-icon">{item.icon}</span>

                      {/* LABEL + Highlighted Search */}
                      <span
                        className="spotlight-label"
                        dangerouslySetInnerHTML={{
                          __html: highlight(item.label, query),
                        }}
                      />
                    </a>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------
   Highlight matched text in results  
-------------------------------------- */
function highlight(text, q) {
  if (!q) return text;
  const regex = new RegExp(`(${q})`, "gi");
  return text.replace(regex, `<mark style="
    background: var(--accent);
    color: white;
    padding: 0 4px;
    border-radius: 4px;
  ">$1</mark>`);
}
