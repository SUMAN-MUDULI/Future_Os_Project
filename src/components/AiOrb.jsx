import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import VoiceEngine from "../ai/voice/VoiceEngine";
import { WakeWord } from "../ai/voice/WakeWord";

export default function AiOrb() {
  const [listening, setListening] = useState(false);
  const [wakePulse, setWakePulse] = useState(false);
  const orbRef = useRef(null);
  const engine = useRef(null);

  useEffect(() => {
    engine.current = new VoiceEngine({
      onStart: () => setListening(true),
      onEnd: () => setListening(false),
      onResult: ({ text }) =>
        window.dispatchEvent(
          new CustomEvent("future:voiceResult", { detail: { text } })
        ),
    });

    WakeWord.init({
      onWake: () => {
        setWakePulse(true);
        setTimeout(() => setWakePulse(false), 1200);

        window.dispatchEvent(new Event("future:openChat"));

        engine.current?.speak("Namaste! Main Future hoon. Kaise madad karoon?");
        setTimeout(() => engine.current?.start(), 600);
      },
    });

    WakeWord.start();
  }, []);

  return (
    <>
      <div
        ref={orbRef}
        onClick={() => {
          window.dispatchEvent(new Event("future:openChat"));
        }}
        className="fixed bottom-20 right-10 w-16 h-16 z-[999] rounded-full
          border border-white/10 bg-white/5 backdrop-blur-xl
          shadow-lg flex items-center justify-center cursor-pointer"
      >
        {/* Wake Pulse */}
        <AnimatePresence>
          {wakePulse && (
            <motion.div
              className="absolute inset-0 rounded-full"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
              style={{ boxShadow: "0 0 40px rgba(130, 90, 255, 0.8)" }}
            />
          )}
        </AnimatePresence>

        {/* Core Orb */}
        <motion.div
          className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 shadow-xl"
          animate={{
            scale: listening ? [1, 1.35, 1] : [1, 1.15, 1],
            opacity: listening ? [1, 0.6, 1] : [1, 0.85, 1],
          }}
          transition={{ repeat: Infinity, duration: listening ? 1.2 : 3 }}
        />
      </div>
    </>
  );
}
