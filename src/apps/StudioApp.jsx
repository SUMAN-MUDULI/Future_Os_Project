// src/apps/StudioApp.jsx
import { useRef, useState, useEffect } from "react";

export default function StudioApp() {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const [painting, setPainting] = useState(false);
  const [color, setColor] = useState("#fff");
  const [size, setSize] = useState(6);
  const [tool, setTool] = useState("brush"); // brush | eraser
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = color;
    ctx.lineWidth = size;

    ctxRef.current = ctx;
  }, []);

  // START DRAW
  const start = (e) => {
    const pos = getPos(e);
    const ctx = ctxRef.current;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);

    saveHistory();
    setPainting(true);
  };

  // DRAW
  const draw = (e) => {
    if (!painting) return;
    const pos = getPos(e);
    const ctx = ctxRef.current;

    ctx.lineWidth = size;
    ctx.strokeStyle = tool === "eraser" ? "rgba(0,0,0,1)" : color;
    ctx.globalCompositeOperation = tool === "eraser" ? "destination-out" : "source-over";

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  // STOP DRAW
  const stop = () => {
    setPainting(false);
    ctxRef.current.globalCompositeOperation = "source-over";
  };

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  // SAVE history for UNDO
  const saveHistory = () => {
    const canvas = canvasRef.current;
    const snapshot = canvas.toDataURL();
    setHistory((prev) => [...prev, snapshot]);
  };

  // UNDO
  const undo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    const img = new Image();
    img.src = last;

    img.onload = () => {
      ctxRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      ctxRef.current.drawImage(img, 0, 0);
    };

    setHistory((prev) => prev.slice(0, -1));
  };

  // CLEAR
  const clearCanvas = () => {
    saveHistory();
    ctxRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  // SAVE PNG
  const saveImage = () => {
    const link = document.createElement("a");
    link.download = `studio-${Date.now()}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="w-full h-full flex flex-col bg-black/10 backdrop-blur-md text-white select-none">

      {/* TOP BAR */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex gap-3">
          <button
            onClick={() => setTool("brush")}
            className={`px-3 py-1 rounded-lg text-sm ${tool === "brush" ? "bg-purple-600" : "bg-white/10"}`}
          >
            Brush
          </button>

          <button
            onClick={() => setTool("eraser")}
            className={`px-3 py-1 rounded-lg text-sm ${tool === "eraser" ? "bg-purple-600" : "bg-white/10"}`}
          >
            Eraser
          </button>

          <button
            onClick={undo}
            className="px-3 py-1 rounded-lg bg-white/10 text-sm"
          >
            Undo
          </button>

          <button
            onClick={clearCanvas}
            className="px-3 py-1 rounded-lg bg-white/10 text-sm"
          >
            Clear
          </button>
        </div>

        {/* Save */}
        <button
          onClick={saveImage}
          className="px-3 py-1 rounded-lg bg-purple-600 text-sm"
        >
          Save PNG
        </button>
      </div>

      {/* CANVAS AREA */}
      <div className="flex-1 relative">
        <canvas
          ref={canvasRef}
          onMouseDown={start}
          onMouseMove={draw}
          onMouseUp={stop}
          onMouseLeave={stop}
          onTouchStart={start}
          onTouchMove={draw}
          onTouchEnd={stop}
          className="w-full h-full bg-[#1a1a1a] touch-none"
        />
      </div>

      {/* BOTTOM TOOLBAR */}
      <div className="p-4 bg-white/5 border-t border-white/10 flex items-center justify-between">

        {/* COLORS */}
        <div className="flex gap-2">
          {["#fff", "#ff3b30", "#ffcc00", "#30d158", "#0a84ff", "#bf5af2"].map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className="w-6 h-6 rounded-full border border-white/20"
              style={{ background: c }}
            />
          ))}
        </div>

        {/* SIZE SLIDER */}
        <div className="flex items-center gap-3">
          <span className="text-xs">Size</span>
          <input
            type="range"
            min="2"
            max="40"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-28"
          />
        </div>

      </div>
    </div>
  );
}
