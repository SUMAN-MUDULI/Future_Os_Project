// src/apps/StudioPro.jsx
import { useEffect, useRef, useState } from "react";

export default function StudioPro() {
  const containerRef = useRef(null);

  const [layers, setLayers] = useState([]);
  const [activeLayer, setActiveLayer] = useState(null);

  const [tool, setTool] = useState("brush"); // brush | eraser | highlighter
  const [color, setColor] = useState("#ffffff");
  const [size, setSize] = useState(8);
  const [opacity, setOpacity] = useState(1);

  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  const [painting, setPainting] = useState(false);

  //=====================================================
  // CREATE INITIAL FIRST LAYER
  //=====================================================
  useEffect(() => {
    addLayer();
  }, []);

  const addLayer = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1600;
    canvas.height = 900;
    const ctx = canvas.getContext("2d");

    const newLayer = {
      id: Date.now(),
      canvas,
      ctx,
      visible: true,
      blend: "normal",
      name: `Layer ${layers.length + 1}`,
    };

    setLayers((prev) => [...prev, newLayer]);
    setActiveLayer(newLayer.id);
  };

  const deleteLayer = (id) => {
    if (layers.length === 1) return;
    setLayers((prev) => prev.filter((l) => l.id !== id));
    setActiveLayer(layers[0]?.id);
  };

  const toggleVisibility = (id) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l))
    );
  };

  const changeBlend = (id, mode) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, blend: mode } : l))
    );
  };

  //=====================================================
  // DRAWING
  //=====================================================

  const getActiveCtx = () => {
    const layer = layers.find((l) => l.id === activeLayer);
    return layer ? layer.ctx : null;
  };

  const startDraw = (e) => {
    const ctx = getActiveCtx();
    if (!ctx) return;

    const { x, y } = getPos(e);

    ctx.beginPath();
    ctx.moveTo(x, y);

    saveHistory();
    setPainting(true);
  };

  const draw = (e) => {
    if (!painting) return;
    const ctx = getActiveCtx();
    if (!ctx) return;

    const { x, y } = getPos(e);

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = size;
    ctx.strokeStyle = color;
    ctx.globalAlpha = opacity;

    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "rgba(0,0,0,1)";
    } else if (tool === "highlighter") {
      ctx.globalCompositeOperation = "overlay";
    } else {
      ctx.globalCompositeOperation = "source-over";
    }

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => {
    setPainting(false);
    const ctx = getActiveCtx();
    if (ctx) ctx.globalCompositeOperation = "source-over";
  };

  const getPos = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    return { x, y };
  };

  //=====================================================
  // HISTORY (UNDO / REDO)
  //=====================================================

  const saveHistory = () => {
    const snapshot = layers.map((l) => l.canvas.toDataURL());
    setHistory((prev) => [...prev, snapshot]);
    setRedoStack([]);
  };

  const undo = () => {
    if (history.length === 0) return;

    const last = history[history.length - 1];
    setRedoStack((prev) => [...prev, layers.map((l) => l.canvas.toDataURL())]);

    last.forEach((imgData, i) => {
      const img = new Image();
      img.src = imgData;
      img.onload = () => {
        const ctx = layers[i].ctx;
        ctx.clearRect(0, 0, layers[i].canvas.width, layers[i].canvas.height);
        ctx.drawImage(img, 0, 0);
      };
    });

    setHistory((prev) => prev.slice(0, -1));
  };

  const redo = () => {
    if (redoStack.length === 0) return;

    const last = redoStack[redoStack.length - 1];

    last.forEach((imgData, i) => {
      const img = new Image();
      img.src = imgData;
      img.onload = () => {
        const ctx = layers[i].ctx;
        ctx.clearRect(0, 0, layers[i].canvas.width, layers[i].canvas.height);
        ctx.drawImage(img, 0, 0);
      };
    });

    setRedoStack((prev) => prev.slice(0, -1));
  };

  //=====================================================
  // EXPORT MERGED PNG
  //=====================================================

  const exportPNG = () => {
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = 1600;
    exportCanvas.height = 900;
    const ectx = exportCanvas.getContext("2d");

    layers.forEach((l) => {
      if (!l.visible) return;
      ectx.globalCompositeOperation = l.blend || "normal";
      ectx.drawImage(l.canvas, 0, 0);
    });

    const link = document.createElement("a");
    link.download = `StudioPro-${Date.now()}.png`;
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
  };

  //=====================================================
  // UI
  //=====================================================

  return (
    <div className="w-full h-full flex bg-black/20 text-white backdrop-blur-xl rounded-2xl overflow-hidden">

      {/* SIDEBAR — Layers */}
      <div className="w-60 bg-white/5 border-r border-white/10 p-4 flex flex-col gap-4">
        <h3 className="font-semibold opacity-80 mb-1">Layers</h3>

        <button
          onClick={addLayer}
          className="w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm"
        >
          + Add Layer
        </button>

        {/* LAYER LIST */}
        <div className="flex flex-col gap-2 max-h-[70vh] overflow-y-auto pr-1">
          {layers.map((layer) => (
            <div
              key={layer.id}
              className={`p-2 rounded-lg flex items-center justify-between cursor-pointer border 
                ${activeLayer === layer.id ? "bg-white/20 border-white/20" : "bg-white/10 border-white/5"}
              `}
              onClick={() => setActiveLayer(layer.id)}
            >
              <span className="text-sm">{layer.name}</span>

              <div className="flex items-center gap-2 text-xs">
                {/* Visibility */}
                <button onClick={() => toggleVisibility(layer.id)}>
                  {layer.visible ? "👁️" : "🚫"}
                </button>

                {/* Blend mode */}
                <select
                  value={layer.blend}
                  onChange={(e) => changeBlend(layer.id, e.target.value)}
                  className="bg-transparent text-xs"
                >
                  <option value="normal">Normal</option>
                  <option value="overlay">Overlay</option>
                  <option value="multiply">Multiply</option>
                  <option value="screen">Screen</option>
                </select>

                {/* Delete */}
                <button onClick={() => deleteLayer(layer.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>

        {/* EXPORT */}
        <button
          onClick={exportPNG}
          className="mt-auto w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm"
        >
          Export PNG
        </button>
      </div>

      {/* MAIN CANVAS AREA */}
      <div className="flex-1 relative bg-[#111]">
        {/* CANVAS STACK */}
        <div
          ref={containerRef}
          className="absolute inset-0"
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={stopDraw}
          onMouseLeave={stopDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={stopDraw}
        >
          {layers.map((layer) => (
            <canvas
              key={layer.id}
              width={1600}
              height={900}
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: activeLayer === layer.id ? "auto" : "none",
                opacity: layer.visible ? 1 : 0,
              }}
              ref={(c) => {
                if (c && layer.canvas !== c) {
                  layer.canvas = c;
                  layer.ctx = c.getContext("2d");
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="w-52 bg-white/5 border-l border-white/10 p-4 flex flex-col gap-4">

        <h3 className="font-semibold opacity-80 mb-1">Tools</h3>

        <button
          onClick={() => setTool("brush")}
          className={`py-2 rounded-lg ${tool === "brush" ? "bg-purple-600" : "bg-white/10"}`}
        >
          Brush
        </button>

        <button
          onClick={() => setTool("highlighter")}
          className={`py-2 rounded-lg ${tool === "highlighter" ? "bg-purple-600" : "bg-white/10"}`}
        >
          Highlighter
        </button>

        <button
          onClick={() => setTool("eraser")}
          className={`py-2 rounded-lg ${tool === "eraser" ? "bg-purple-600" : "bg-white/10"}`}
        >
          Eraser
        </button>

        <div className="mt-4">
          <label className="text-sm opacity-70">Brush Size</label>
          <input
            type="range"
            min="2"
            max="40"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full"
          />
        </div>

        <div>
          <label className="text-sm opacity-70">Opacity</label>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.05"
            value={opacity}
            onChange={(e) => setOpacity(e.target.value)}
            className="w-full"
          />
        </div>

        {/* COLOR PICKER */}
        <div className="mt-4">
          <label className="text-sm opacity-70">Color</label>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-full h-10 rounded-lg mt-1"
          />
        </div>

        {/* UNDO / REDO */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={undo}
            className="flex-1 py-2 rounded-lg bg-white/10"
          >
            Undo
          </button>
          <button
            onClick={redo}
            className="flex-1 py-2 rounded-lg bg-white/10"
          >
            Redo
          </button>
        </div>
      </div>
    </div>
  );
}
