import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Music,
  Upload,
  Volume2,
  VolumeX,
  ListMusic,
  X
} from "lucide-react";

export default function MusicApp() {
  const audioRef = useRef(null);
  const fileRef = useRef(null);

  const [tracks, setTracks] = useState([]);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.9);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [progress, setProgress] = useState(0);

  /* ---------------------------------------------
        Upload MP3 / Audio Files
  --------------------------------------------- */
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const list = files
      .filter((f) => f.type.includes("audio"))
      .map((file) => ({
        id: Date.now() + Math.random(),
        title: file.name.replace(/\.(mp3|wav|ogg)$/i, ""),
        src: URL.createObjectURL(file),
      }));

    setTracks((prev) => [...prev, ...list]);

    if (tracks.length === 0 && list.length > 0) {
      setCurrent(0);
      setPlaying(true);
    }
  };

  /* ---------------------------------------------
        Play / Pause
  --------------------------------------------- */
  const togglePlay = () => {
    if (!tracks[current]) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  /* ---------------------------------------------
        Next / Previous Track
  --------------------------------------------- */
  const nextTrack = () => {
    if (tracks.length === 0) return;
    const next = (current + 1) % tracks.length;
    setCurrent(next);
    setPlaying(true);
  };

  const prevTrack = () => {
    if (tracks.length === 0) return;
    const prev = (current - 1 + tracks.length) % tracks.length;
    setCurrent(prev);
    setPlaying(true);
  };

  /* ---------------------------------------------
        Volume
  --------------------------------------------- */
  const toggleMute = () => {
    if (audioRef.current.volume > 0) {
      audioRef.current.volume = 0;
      setVolume(0);
    } else {
      audioRef.current.volume = 0.9;
      setVolume(0.9);
    }
  };

  /* ---------------------------------------------
        Progress Update
  --------------------------------------------- */
  const updateProgress = () => {
    const audio = audioRef.current;
    setProgress((audio.currentTime / audio.duration) * 100 || 0);
  };

  /* ---------------------------------------------
        Auto Play when track changes
  --------------------------------------------- */
  useEffect(() => {
    if (tracks[current] && playing) {
      audioRef.current.play();
    }
  }, [current]);

  /* ---------------------------------------------
        UI
  --------------------------------------------- */
  return (
    <div
      className="
        p-6 md:p-10 min-h-screen 
        bg-gradient-to-b from-white to-gray-100 
        dark:from-black dark:to-[#0c0018]
      "
    >
      <div className="max-w-4xl mx-auto">
        {/* TOP BAR */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-semibold text-main">Music Player</h1>

          <button
            onClick={() => fileRef.current.click()}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 
              text-white flex items-center gap-2 shadow"
          >
            <Upload size={20} /> Upload Songs
          </button>

          <input
            type="file"
            ref={fileRef}
            onChange={handleUpload}
            accept="audio/*"
            multiple
            className="hidden"
          />
        </div>

        {tracks.length === 0 && (
          <p className="text-center text-main/60 mt-20">
            Upload MP3 / Audio files to start listening 🎵
          </p>
        )}

        {/* MAIN PLAYER */}
        {tracks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-3xl shadow-xl border border-white/20"
          >
            {/* Song Title */}
            <h2 className="text-2xl font-semibold text-main text-center mb-6">
              {tracks[current]?.title}
            </h2>

            {/* WAVEFORM SIMULATION */}
            <motion.div
              animate={{ opacity: playing ? 1 : 0.4 }}
              className="flex justify-center gap-1 mb-6"
            >
              {new Array(26).fill(0).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: playing ? [10, 40, 15, 50, 20][i % 5] : 10,
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: i * 0.03,
                  }}
                  className="w-1 rounded-full bg-purple-500"
                />
              ))}
            </motion.div>

            {/* Controls */}
            <div className="flex justify-center items-center gap-8 my-6">
              <IconBtn icon={<SkipBack size={24} />} onClick={prevTrack} />

              <IconBtn
                icon={playing ? <Pause size={26} /> : <Play size={26} />}
                onClick={togglePlay}
                big
              />

              <IconBtn icon={<SkipForward size={24} />} onClick={nextTrack} />
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full h-2 bg-white/20 rounded-full">
                <div
                  className="h-2 rounded-full bg-purple-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Volume */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                className="text-main"
                onClick={toggleMute}
              >
                {volume === 0 ? <VolumeX size={22} /> : <Volume2 size={22} />}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setVolume(v);
                  audioRef.current.volume = v;
                }}
                className="w-40"
              />
            </div>

            {/* Playlist Toggle */}
            <button
              onClick={() => setShowPlaylist(true)}
              className="mt-6 w-full p-3 rounded-xl bg-white/10 text-main 
              flex items-center justify-center gap-2 hover:bg-white/20"
            >
              <ListMusic size={20} /> Playlist ({tracks.length})
            </button>
          </motion.div>
        )}

        {/* AUDIO TAG */}
        <audio
          ref={audioRef}
          src={tracks[current]?.src}
          onTimeUpdate={updateProgress}
          onEnded={nextTrack}
        />

        {/* PLAYLIST POPUP */}
        <AnimatePresence>
          {showPlaylist && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-lg z-[200]
              flex items-center justify-center p-6"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="glass p-6 rounded-3xl w-full max-w-md 
                border border-white/10 shadow-xl relative"
              >
                <button
                  onClick={() => setShowPlaylist(false)}
                  className="absolute top-4 right-4 text-white"
                >
                  <X size={22} />
                </button>

                <h3 className="text-xl font-semibold text-main mb-4">
                  Playlist
                </h3>

                <div className="max-h-[60vh] overflow-y-auto space-y-3 pr-2">
                  {tracks.map((t, i) => (
                    <div
                      key={t.id}
                      onClick={() => {
                        setCurrent(i);
                        setShowPlaylist(false);
                      }}
                      className={`px-4 py-3 rounded-xl cursor-pointer flex items-center gap-3 
                        hover:bg-white/10 transition ${
                          i === current ? "bg-white/10 border border-white/20" : ""
                        }`}
                    >
                      <Music size={22} className="text-purple-400" />
                      <span className="text-main">{t.title}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------------------------------
    REUSABLE ICON BUTTON
---------------------------------------- */
function IconBtn({ icon, onClick, big }) {
  return (
    <button
      onClick={onClick}
      className={`
        p-${big ? "4" : "3"} rounded-full 
        backdrop-blur-xl bg-white/10 border border-white/20 
        text-white shadow-lg transition hover:bg-white/20
      `}
    >
      {icon}
    </button>
  );
}
