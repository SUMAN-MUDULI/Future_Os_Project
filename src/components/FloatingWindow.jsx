// src/components/FloatingWindow.jsx
import { useRef, useState, useEffect } from "react";

export default function FloatingWindow({
  id,
  title,
  x = 120,
  y = 80,
  width = 520,
  height = 380,
  zIndex = 10,
  children,
  onBringToFront = () => {},
  onClose = () => {},
  onUpdate = () => {},
}) {
  const ref = useRef(null);

  const [pos, setPos] = useState({ x, y });
  const [size, setSize] = useState({ w: width, h: height });
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const dragRef = useRef({ sx: 0, sy: 0, ox: 0, oy: 0 });

  useEffect(() => {
    setPos({ x, y });
  }, [x, y]);

  useEffect(() => {
    setSize({ w: width, h: height });
  }, [width, height]);

  // pointer handlers for dragging
  function startDrag(e) {
    const p = getClientPoint(e);
    dragRef.current = { sx: p.x, sy: p.y, ox: pos.x, oy: pos.y };
    setDragging(true);
    onBringToFront();
    e.stopPropagation();
  }
  function onPointerMove(e) {
    if (!dragging) return;
    const p = getClientPoint(e);
    const dx = p.x - dragRef.current.sx;
    const dy = p.y - dragRef.current.sy;
    const nx = clamp(dragRef.current.ox + dx, 8, window.innerWidth - 120);
    const ny = clamp(dragRef.current.oy + dy, 8, window.innerHeight - 80);
    setPos({ x: nx, y: ny });
  }
  function endDrag() {
    if (!dragging) return;
    setDragging(false);
    onUpdate({ x: pos.x, y: pos.y });
  }

  // resize handlers (bottom-right)
  function startResize(e) {
    const p = getClientPoint(e);
    dragRef.current = { sx: p.x, sy: p.y, ow: size.w, oh: size.h };
    setResizing(true);
    onBringToFront();
    e.stopPropagation();
  }
  function onResizeMove(e) {
    if (!resizing) return;
    const p = getClientPoint(e);
    const dx = p.x - dragRef.current.sx;
    const dy = p.y - dragRef.current.sy;
    const nw = clamp(dragRef.current.ow + dx, 260, window.innerWidth - pos.x - 20);
    const nh = clamp(dragRef.current.oh + dy, 160, window.innerHeight - pos.y - 20);
    setSize({ w: nw, h: nh });
  }
  function endResize() {
    if (!resizing) return;
    setResizing(false);
    onUpdate({ w: size.w, h: size.h });
  }

  useEffect(() => {
    function move(e) {
      onPointerMove(e);
      onResizeMove(e);
    }
    function up() {
      endDrag();
      endResize();
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging, resizing, pos, size]);

  return (
    <div
      ref={ref}
      className="fixed rounded-2xl bg-white/5 dark:bg-black/50 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden"
      style={{
        left: pos.x,
        top: pos.y,
        width: size.w,
        height: size.h,
        zIndex,
        touchAction: "none",
      }}
      onMouseDown={() => onBringToFront()}
      onTouchStart={() => onBringToFront()}
    >
      {/* Title bar */}
      <div
        className="flex items-center justify-between px-4 py-2 cursor-grab select-none bg-gradient-to-b from-white/3 to-transparent"
        onPointerDown={startDrag}
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <div className="ml-2 text-sm font-medium text-white/90">{title}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              // simple minimize -> just close for now
              onClose();
            }}
            className="px-2 py-1 rounded-md hover:bg-white/5"
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="w-full h-[calc(100%-44px)] overflow-auto">{children}</div>

      {/* Resize handle */}
      <div
        onPointerDown={startResize}
        className="absolute right-2 bottom-2 w-4 h-4 cursor-se-resize opacity-80"
        aria-hidden
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M0 12L12 0M6 12L12 6M0 6L6 0" stroke="rgba(255,255,255,0.6)" strokeWidth="1.2" />
        </svg>
      </div>
    </div>
  );
}

/* helpers */
function getClientPoint(e) {
  if (e.touches && e.touches[0]) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
  return { x: e.clientX, y: e.clientY };
}
function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}
