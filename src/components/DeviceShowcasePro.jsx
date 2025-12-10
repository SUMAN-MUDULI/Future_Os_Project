import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

/**
 * DeviceShowcasePro
 * Props:
 *  - frameSrc (string) : device frame image (svg/png) with transparent screen cutout
 *  - screenSrc (string) : screen content image (or sprite) shown below the frame
 *  - width (number) : ideal visual width in px (component is responsive)
 *  - height (number) : ideal visual height in px
 *  - alt (string)
 *
 * Usage:
 * <DeviceShowcasePro frameSrc="/images/frame.svg" screenSrc="/images/screen.jpg" width={420} height={900} />
 */

export default function DeviceShowcasePro({
  frameSrc = "/images/device-frame.svg",
  screenSrc = "/images/device-screen.jpg",
  width = 420,
  height = 820,
  alt = "Device preview",
}) {
  const containerRef = useRef(null);
  const screenRef = useRef(null);
  const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // motion values for tilt / parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useTransform(my, (v) => v * 0.06); // rotateX from pointer
  const ry = useTransform(mx, (v) => v * -0.06); // rotateY from pointer
  const tx = useTransform(mx, (v) => v * -0.06); // translate (subtle)
  const ty = useTransform(my, (v) => v * -0.04);

  const [isTouch, setIsTouch] = useState(false);
  const [floatPhase, setFloatPhase] = useState(0);

  // determine touch-capable device
  useEffect(() => {
    setIsTouch(
      typeof window !== "undefined" &&
        ("ontouchstart" in window || navigator.maxTouchPoints > 0)
    );
  }, []);

  // pointer move handler
  useEffect(() => {
    if (prefersReduced || isTouch) return;

    const el = containerRef.current;
    if (!el) return;

    function handleMove(e) {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const px = (e.clientX - cx) / rect.width; // -0.5..0.5
      const py = (e.clientY - cy) / rect.height;

      // animate towards target using framer's animate to keep motion smooth
      animate(mx, px, { type: "spring", stiffness: 250, damping: 30 });
      animate(my, py, { type: "spring", stiffness: 250, damping: 30 });
    }

    function reset() {
      animate(mx, 0, { type: "spring", stiffness: 280, damping: 30 });
      animate(my, 0, { type: "spring", stiffness: 280, damping: 30 });
    }

    window.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", reset);
    window.addEventListener("resize", reset);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", reset);
    };
  }, [mx, my, prefersReduced, isTouch]);

  // subtle float cycle
  useEffect(() => {
    if (prefersReduced) return;
    let raf = null;
    let t = 0;
    function tick() {
      t += 0.018; // speed
      setFloatPhase(Math.sin(t));
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  // computed transforms (applied inline)
  const floatY = floatPhase * 6; // 6px bob
  const bloomScale = 1 + Math.abs(floatPhase) * 0.02;

  // click-to-enlarge accessibility: keyboard focus outline already handled by globals
  return (
    <div className="device-pro-wrapper" ref={containerRef} style={{ width: "100%", maxWidth: `${Math.min(width, 900)}px` }}>
      {/* bloom layers */}
      <div className="device-bloom" aria-hidden>
        <div className="bloom-layer bloom-1" style={{ transform: `scale(${bloomScale}) translateY(${floatY * 0.5}px)` }} />
        <div className="bloom-layer bloom-2" style={{ transform: `scale(${bloomScale * 0.92}) translateY(${floatY * 0.7}px)` }} />
        <div className="bloom-layer bloom-3" style={{ transform: `scale(${bloomScale * 0.86}) translateY(${floatY * 0.9}px)` }} />
      </div>

      {/* backlight halo */}
      <div className="device-backlight" style={{ transform: `translateY(${floatY * -0.2}px)` }} aria-hidden />

      {/* floating device - uses framer-motion transforms */}
      <motion.div
        className="device-3d-container device-float"
        style={{
          rotateX: rx,
          rotateY: ry,
          translateX: tx,
          translateY: ty,
        }}
        animate={{ translateY: floatY }}
        transition={{ type: "spring", stiffness: 40, damping: 10 }}
      >
        {/* ground shadow */}
        <div className="device-ground" aria-hidden />

        {/* screen layer — below the frame */}
        <div
          className="device-screen-layer"
          style={{
            width: "100%",
            maxWidth: `${width}px`,
            aspectRatio: `${width} / ${height}`,
            pointerEvents: "none",
          }}
        >
          {/* Screen image (use next/image if you prefer) */}
          <img
            ref={screenRef}
            src={screenSrc}
            alt={`${alt} screen`}
            className="device-screen-img responsive-media"
            loading="eager"
            style={{
              transform: `translateZ(40px) translateY(${floatY * -0.2}px) scale(${1 + Math.abs(floatPhase) * 0.003})`,
              borderRadius: 20,
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            }}
          />
        </div>

        {/* frame image sits on top */}
        <img
          src={frameSrc}
          alt={`${alt} frame`}
          className="device-frame-img responsive-media"
          style={{
            width: "100%",
            maxWidth: `${width}px`,
            transform: `translateZ(80px) translateY(${floatY * -0.12}px)`,
          }}
          loading="eager"
        />

        {/* front shine */}
        <div className="device-shine" aria-hidden style={{ transform: `translateZ(120px)` }} />
      </motion.div>

      {/* reflection below */}
      <div className="device-reflection-wrap" aria-hidden style={{ transform: `translateY(${floatY * 0.5}px)` }}>
        <div className="device-reflection-inner">
          <img
            src={screenSrc}
            alt={`${alt} reflection`}
            className="device-reflection-img responsive-media"
            style={{
              filter: "blur(6px) saturate(.6)",
              opacity: 0.22,
              transform: `scaleY(-1) translateY(-8px)`,
            }}
            loading="eager"
          />
          <div className="reflection-mask" />
        </div>
      </div>
    </div>
  );
}
