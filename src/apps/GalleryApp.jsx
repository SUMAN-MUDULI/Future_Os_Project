import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, Download, Trash2, ZoomIn } from "lucide-react";

export default function GalleryApp() {
  const [images, setImages] = useState([]);
  const [viewer, setViewer] = useState(null); // { src, index }
  const fileRef = useRef(null);

  /* ----------------------------
      ADD IMAGES (UPLOAD)
  ---------------------------- */
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImgs = files.map((file) => ({
      src: URL.createObjectURL(file),
      id: Date.now() + Math.random(),
    }));
    setImages((prev) => [...newImgs, ...prev]);
  };

  /* ----------------------------
      DELETE IMAGE
  ---------------------------- */
  const deleteImage = () => {
    if (viewer === null) return;
    setImages((imgs) => imgs.filter((_, i) => i !== viewer.index));
    setViewer(null);
  };

  /* ----------------------------
      DOWNLOAD IMAGE
  ---------------------------- */
  const downloadImage = () => {
    const a = document.createElement("a");
    a.href = viewer.src;
    a.download = "FutureOS-Image.jpg";
    a.click();
  };

  /* ----------------------------
      DRAG & DROP IMPORT
  ---------------------------- */
  const onDrop = (e) => {
    e.preventDefault();
    let files = [...e.dataTransfer.files];

    const newImgs = files.map((file) => ({
      src: URL.createObjectURL(file),
      id: Date.now() + Math.random(),
    }));
    setImages((prev) => [...newImgs, ...prev]);
  };

  const prevent = (e) => e.preventDefault();

  return (
    <div
      className="p-6 md:p-10 min-h-screen bg-gradient-to-b 
      from-white to-gray-100 dark:from-black dark:to-[#0c0018]"
      onDrop={onDrop}
      onDragOver={prevent}
    >
      <div className="max-w-5xl mx-auto">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-main">Gallery</h1>

          <button
            onClick={() => fileRef.current.click()}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 
            text-white flex items-center gap-2 shadow"
          >
            <Upload size={20} /> Add Photos
          </button>

          <input
            type="file"
            accept="image/*"
            multiple
            ref={fileRef}
            onChange={handleUpload}
            className="hidden"
          />
        </div>

        {/* ----------------------
             Masonry Grid
        ------------------------*/}
        {images.length === 0 ? (
          <p className="text-center text-main/70 mt-10">
            Drag & Drop images or upload.
          </p>
        ) : (
          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {images.map((img, index) => (
              <motion.div
                key={img.id}
                layout
                className="break-inside-avoid cursor-pointer overflow-hidden rounded-2xl group"
                whileHover={{ scale: 1.02 }}
                onClick={() => setViewer({ src: img.src, index })}
              >
                <motion.img
                  src={img.src}
                  className="w-full rounded-2xl shadow-md group-hover:opacity-90"
                  alt="gallery"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ----------------------------------------------------
            IMAGE VIEWER (LIGHTBOX)
      ----------------------------------------------------- */}
      <AnimatePresence>
        {viewer && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[200] 
            flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close Button */}
            <button
              onClick={() => setViewer(null)}
              className="absolute top-6 right-6 text-white text-3xl"
            >
              <X size={32} />
            </button>

            {/* Controls */}
            <div className="absolute bottom-10 flex gap-6">
              <IconBtn icon={<Download />} onClick={downloadImage} />
              <IconBtn icon={<ZoomIn />} onClick={() => {}} />
              <IconBtn icon={<Trash2 />} onClick={deleteImage} danger />
            </div>

            {/* Zoomable Image */}
            <motion.img
              key={viewer.src}
              src={viewer.src}
              className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------------
    REUSABLE ICON BUTTON
---------------------------------------- */
function IconBtn({ icon, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-full backdrop-blur-xl 
      bg-white/10 border border-white/20 shadow-lg text-white 
      hover:bg-white/20 transition ${
        danger ? "hover:bg-red-600/60" : ""
      }`}
    >
      {icon}
    </button>
  );
}
