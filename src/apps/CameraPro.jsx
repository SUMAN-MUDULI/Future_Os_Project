// src/apps/CameraPro.jsx
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";

export default function CameraPro() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [capturedImg, setCapturedImg] = useState(null);

  const [recorder, setRecorder] = useState(null);
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState(null);

  const [screenStream, setScreenStream] = useState(null);
  const [screenURL, setScreenURL] = useState(null);

  // -------------------------
  // START CAMERA
  // -------------------------
  const startCamera = async () => {
    try {
      const camStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      videoRef.current.srcObject = camStream;
      setStream(camStream);
    } catch (e) {
      alert("Camera access blocked. Please allow permissions.");
    }
  };

  // -------------------------
  // STOP CAMERA
  // -------------------------
  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
  };

  // -------------------------
  // CAPTURE PHOTO
  // -------------------------
  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const img = canvas.toDataURL("image/png");
    setCapturedImg(img);
  };

  // -------------------------
  // SAVE PHOTO AS PDF
  // -------------------------
  const savePDF = () => {
    if (!capturedImg) return;
    const pdf = new jsPDF("landscape");
    pdf.addImage(capturedImg, "PNG", 10, 10, 280, 160);
    pdf.save("FutureOS-Captured.pdf");
  };

  // -------------------------
  // START VIDEO RECORDING
  // -------------------------
  const startRecording = () => {
    if (!stream) return alert("Start camera first.");

    const rec = new MediaRecorder(stream);
    let chunks = [];

    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = () => {
      const blob = new Blob(chunks, { type: "video/mp4" });
      setVideoURL(URL.createObjectURL(blob));
    };

    rec.start();
    setRecorder(rec);
    setRecording(true);
  };

  const stopRecording = () => {
    recorder.stop();
    setRecording(false);
  };

  // -------------------------
  // SCREEN RECORDING
  // -------------------------
  const startScreenRecord = async () => {
    try {
      const scrStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      const rec = new MediaRecorder(scrStream);
      let chunks = [];

      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        const blob = new Blob(chunks, { type: "video/mp4" });
        setScreenURL(URL.createObjectURL(blob));
      };

      rec.start();
      setRecorder(rec);
      setScreenStream(scrStream);
      setRecording(true);
    } catch (err) {
      alert("Screen record permission denied.");
    }
  };

  const stopScreenRecord = () => {
    recorder.stop();
    screenStream.getTracks().forEach((t) => t.stop());
    setRecording(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6 glass rounded-3xl max-w-4xl mx-auto my-10 
                 border border-white/20 shadow-xl"
    >
      <h2 className="text-3xl font-semibold text-main mb-4">
        📷 FutureOS Camera Pro
      </h2>

      {/* CAMERA FEED */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg">
        <video
          ref={videoRef}
          autoPlay
          className="w-full rounded-xl bg-black"
        />

        <canvas ref={canvasRef} className="hidden"></canvas>
      </div>

      {/* BUTTON GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
        <button onClick={startCamera} className="btn-primary">
          Start Camera
        </button>

        <button onClick={stopCamera} className="btn-secondary">
          Stop Camera
        </button>

        <button onClick={capturePhoto} className="btn-primary">
          Capture Photo
        </button>

        <button
          onClick={savePDF}
          className="btn-secondary"
          disabled={!capturedImg}
        >
          Save Photo as PDF
        </button>

        {!recording ? (
          <button onClick={startRecording} className="btn-primary">
            🎥 Start Recording
          </button>
        ) : (
          <button onClick={stopRecording} className="btn-danger">
            ⏹ Stop Recording
          </button>
        )}

        {!recording ? (
          <button onClick={startScreenRecord} className="btn-primary">
            🖥 Start Screen Record
          </button>
        ) : (
          <button onClick={stopScreenRecord} className="btn-danger">
            ⏹ Stop Screen
          </button>
        )}
      </div>

      {/* PREVIEW SECTION */}
      <div className="mt-8 space-y-6">
        {capturedImg && (
          <img
            src={capturedImg}
            alt="Captured"
            className="rounded-xl shadow-lg"
          />
        )}

        {videoURL && (
          <video
            src={videoURL}
            controls
            className="rounded-xl shadow-lg"
          />
        )}

        {screenURL && (
          <video
            src={screenURL}
            controls
            className="rounded-xl shadow-lg"
          />
        )}
      </div>
    </motion.div>
  );
}
