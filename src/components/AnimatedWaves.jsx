import { useEffect, useRef } from "react";

/**
 * AnimatedWaves.jsx
 *
 * Layered SVG waves + subtle floating blobs for the Future OS hero.
 * - Uses CSS classes `.wave` and `.wave-slow` from globals.css for horizontal motion.
 * - Provides accessible aria-hidden when used as purely decorative.
 * - Responsive: the SVG fills the section and preserves aspect ratio.
 *
 * Usage: place inside Hero.jsx (already wired in your Hero component).
 */

export default function AnimatedWaves({ className = "" }) {
  const svgRef = useRef(null);

  // Optional: minor runtime tweak to ensure the SVG always fills height on some browsers
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    // force redraw to prevent some mobile clipping bugs
    const id = requestAnimationFrame(() => el.style.willChange = "transform");
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      className={`absolute inset-0 -z-10 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Decorative floating blobs (behind content) */}
      <div className="absolute -left-24 -top-16 w-72 h-72 rounded-full bg-white/6 blur-3xl animate-float-slow" />
      <div className="absolute right-[-40px] bottom-[-40px] w-96 h-96 rounded-full bg-white/5 blur-3xl animate-float-slow" />

      {/* SVG Waves - two layered paths for parallax */}
      <svg
        ref={svgRef}
        className="w-full h-full"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="g-primary" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.9" />
          </linearGradient>

        <filter id="darkGlow" x="-40%" y="-40%" width="180%" height="180%">
  <feGaussianBlur stdDeviation="28" result="blur" />
  <feMerge>
    <feMergeNode in="blur" />
    <feMergeNode in="SourceGraphic" />
  </feMerge>
</filter>

        </defs>

        {/* BACK LAYER (slower, provides depth) */}
        <g filter="url(#softGlow)" className="wave-slow">
          <path
            d="M0,160 C200,110 400,220 640,190 C880,160 1080,80 1320,120 C1400,140 1440,150 1440,150 L1440,420 L0,420 Z"
         fill="var(--wave1)"

            opacity="0.68"
          />
        </g>

        {/* MID LAYER (slightly faster) */}
        <g className="wave">
          <path
            d="M0,200 C180,260 360,120 600,140 C840,160 1020,260 1260,190 C1360,150 1440,180 1440,180 L1440,420 L0,420 Z"
        fill="var(--wave2)"

            opacity="0.95"
          />
        </g>

        {/* FRONT LAYER — subtle highlight */}
        <g className="wave" transform="translate(0,6)">
          <path
            d="M0,230 C260,180 520,260 760,220 C1000,180 1180,120 1440,180 L1440,420 L0,420 Z"
            fill="var(--wave3)"

          />
        </g>

        {/* Optional: thin top shine curve */}
        <path
          d="M0,60 C360,0 720,120 1080,60 C1320,20 1440,40 1440,40 L1440,0 L0,0 Z"
          fill="var(--wave-shine)"

        />

      </svg>
    </div>
  );
}
