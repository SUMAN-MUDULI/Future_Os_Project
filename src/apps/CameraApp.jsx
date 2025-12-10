import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, RefreshCcw, Video, StopCircle, Monitor, FileText } from "lucide-react";
import jsPDF from "jspdf";

export default function CameraApp() {
  const videoRef = useRef(null);
  const screenVideoRef = useRef(null);
  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const screenRecorderRef = useRef(null);

  const [recording, setRecording] = useState(false);
  const [screenRecording, setScreenRecording] = useState(false);
  const [facingMode, setFacingMode] = useState("user");

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode },
        audio: true,
      });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
    } catch (e) {
      alert("Camera permission denied!");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  const capturePhoto = () => {
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(videoRef.current, 0, 0);

    const url = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = url;
    link.download = `photo-${Date.now()}.png`;
    link.click();
  };

  const startVideoRecord = () => {
    const stream = streamRef.current;
    const recorder = new MediaRecorder(stream);
    recorderRef.current = recorder;

    const chunks = [];
    recorder.ondataavailable = (e) => chunks.push(e.data);

    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/mp4" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = `video-${Date.now()}.mp4`;
      link.click();
    };

    recorder.start();
    setRecording(true);
  };

  const stopVideoRecord = () => {
    recorderRef.current?.stop();
    setRecording(false);
  };

  const startScreenRecord = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      screenVideoRef.current.srcObject = stream;

      const recorder = new MediaRecorder(stream);
      screenRecorderRef.current = recorder;

      const chunks = [];
      recorder.ondataavailable = (e) => chunks.push(e.data);

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "video/mp4" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `screen-${Date.now()}.mp4`;
        a.click();
      };

      recorder.start();
      setScreenRecording(true);
    } catch (err) {
      alert("Screen recording denied!");
    }
  };

  const stopScreenRecord = () => {
    screenRecorderRef.current?.stop();
    setScreenRecording(false);
    const tracks = screenVideoRef.current?.srcObject?.getTracks();
    tracks?.forEach((t) => t.stop());
  };

  const exportPDF = () => {
    const pdf = new jsPDF();
    const video = videoRef.current;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imgData = canvas.toDataURL("image/png");

    pdf.addImage(imgData, "PNG", 0, 0, 210, 297);
    pdf.save(`camera-capture-${Date.now()}.pdf`);
  };

  const switchCamera = () => {
    setFacingMode((curr) => (curr === "user" ? "environment" : "user"));
    setTimeout(startCamera, 300);
  };

  return (
    <div className="w-full h-full bg-black/40 rounded-xl p-4 flex flex-col gap-3">
      <h2 className="text-white text-lg font-semibold mb-2">Camera App Pro</h2>

      {/* CAMERA VIEW */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full rounded-lg bg-black"
      />

      {/* SCREEN RECORD PREVIEW */}
      {screenRecording && (
        <video
          ref={screenVideoRef}
          autoPlay
          muted
          playsInline
          className="w-full rounded-lg mt-2 border border-white/20"
        />
      )}

      {/* CONTROLS */}
      <div className="flex flex-wrap gap-3 mt-3">
        <button onClick={startCamera} className="btn-main">
          <Camera size={18} /> Start
        </button>

        <button onClick={stopCamera} className="btn-red">
          <CameraOff size={18} /> Stop
        </button>

        <button onClick={switchCamera} className="btn-main">
          <RefreshCcw size={18} /> Switch
        </button>

        <button onClick={capturePhoto} className="btn-main">
          📸 Photo
        </button>

        {!recording ? (
          <button onClick={startVideoRecord} className="btn-green">
            <Video size={18} /> Record
          </button>
        ) : (
          <button onClick={stopVideoRecord} className="btn-red">
            <StopCircle size={18} /> Stop
          </button>
        )}

        {!screenRecording ? (
          <button onClick={startScreenRecord} className="btn-yellow">
            <Monitor size={18} /> Screen
          </button>
        ) : (
          <button onClick={stopScreenRecord} className="btn-red">
            Stop Screen
          </button>
        )}

        <button onClick={exportPDF} className="btn-main">
          <FileText size={18} /> PDF
        </button>
      </div>

      <style jsx>{`
        .btn-main {
          background: rgba(255, 255, 255, 0.1);
          padding: 8px 12px;
          border-radius: 10px;
          color: white;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .btn-red {
          background: #ff3b30;
          padding: 8px 12px;
          border-radius: 10px;
          color: white;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .btn-green {
          background: #34c759;
          padding: 8px 12px;
          border-radius: 10px;
          color: white;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .btn-yellow {
          background: #ffcc00;
          color: black;
          padding: 8px 12px;
          border-radius: 10px;
          color: white;
          display: flex;
          align-items: center;
          gap: 6px;
        }
      `}</style>
    </div>
  );
}
