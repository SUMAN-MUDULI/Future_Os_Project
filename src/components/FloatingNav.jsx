// src/components/FloatingNav.jsx
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";

export default function FloatingNav() {
  const router = useRouter();
  const navRef = useRef(null);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Underline animation
  const [underline, setUnderline] = useState({
    width: 0,
    left: 0,
    opacity: 0,
  });

  const links = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/#features" },
    { label: "Contact", href: "/contact" },
  ];

  /* -------------------------------------------
     Scroll shrink effect
  -------------------------------------------- */
  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  /* -------------------------------------------
     Sync underline with active route
  -------------------------------------------- */
  useEffect(() => {
    if (!navRef.current) return;

    const active = navRef.current.querySelector(".nav-active");
    if (!active) return;

    const rect = active.getBoundingClientRect();
    const nav = navRef.current.getBoundingClientRect();

    setUnderline({
      width: rect.width,
      left: rect.left - nav.left,
      opacity: 1,
    });
  }, [router.asPath]);

  /* -------------------------------------------
     Hover underline
  -------------------------------------------- */
  const handleHover = (e) => {
    if (!navRef.current) return;

    const rect = e.target.getBoundingClientRect();
    const nav = navRef.current.getBoundingClientRect();

    setUnderline({
      width: rect.width,
      left: rect.left - nav.left,
      opacity: 1,
    });
  };

  const handleLeave = () => {
    const active = navRef.current.querySelector(".nav-active");

    if (active) {
      const rect = active.getBoundingClientRect();
      const nav = navRef.current.getBoundingClientRect();

      setUnderline({
        width: rect.width,
        left: rect.left - nav.left,
        opacity: 1,
      });
    } else {
      setUnderline((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  /* -------------------------------------------
     JSX
  -------------------------------------------- */
  return (
    <>
      {/* DESKTOP NAV */}
      <motion.nav
        ref={navRef}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        onMouseLeave={handleLeave}
        className={`
          hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-[999]
          px-12 py-3 rounded-2xl items-center gap-10
          backdrop-blur-2xl bg-white/10 dark:bg-black/40
          border border-white/10 dark:border-white/5
          shadow-[0_8px_30px_rgba(0,0,0,0.35)]
          transition-all duration-300
          ${scrolled ? "scale-95 opacity-90" : "scale-100 opacity-100"}
        `}
      >
        {/* Animated underline */}
        <motion.div
          className="absolute bottom-2 h-[3px] rounded-full bg-purple-400"
          animate={underline}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
        />

        {links.map(({ href, label }) => {
          const active = router.asPath === href;
          return (
            <Link
              key={href}
              href={href}
              className={`relative text-[15.5px] font-medium tracking-wide transition
                ${active ? "text-white nav-active" : "text-black/80 dark:text-white/80"}
              `}
              onMouseEnter={handleHover}
            >
              {label}
            </Link>
          );
        })}
      </motion.nav>

      {/* MOBILE NAV BUTTON */}
      <button
        onClick={() => setMenuOpen(true)}
        className="
          md:hidden fixed top-6 left-6 z-[999]
          px-3 py-2 rounded-xl text-white text-lg
          backdrop-blur-xl bg-white/10 dark:bg-black/30
          border border-white/10 shadow-lg
        "
      >
        ☰
      </button>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[998]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />

            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="
                fixed top-0 left-0 h-full w-64 z-[999]
                px-6 py-10
                bg-white/10 dark:bg-black/60 backdrop-blur-2xl
                border-r border-white/10 shadow-2xl
              "
            >
              <button
                onClick={() => setMenuOpen(false)}
                className="text-white text-2xl mb-8"
              >
                ✕
              </button>

              <div className="flex flex-col gap-6">
                {links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-white/90 text-lg tracking-wide hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
