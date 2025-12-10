// src/pages/settings.jsx
import Head from "next/head";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { Moon, Sun, Languages, Cpu, Mic, Radio } from "lucide-react";

import { WakeWord } from "../ai/voice/WakeWord";
import WakeTraining from "../components/WakeTraining";

const STORAGE_KEY = "futureos:settings:v1";

export default function Settings() {
  const { theme, setTheme } = useTheme();

  // Local settings (NOT theme)
  const [options, setOptions] = useState({
    motion: true,
    sound: true,
    haptics: false,
    language: "en",
    wakeEnabled: true,
    continuous: false,
    voiceIntro: true,
  });

  const [mounted, setMounted] = useState(false);

  // Load settings
  useEffect(() => {
    setMounted(true);

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setOptions((s) => ({ ...s, ...JSON.parse(raw) }));
      }
    } catch (e) {
      console.warn("Load settings failed", e);
    }

    // WakeWord state
    try {
      const w = WakeWord.getSettings?.() || {};
      setOptions((s) => ({
        ...s,
        wakeEnabled: w.enabled ?? s.wakeEnabled,
        continuous: w.continuous ?? s.continuous,
      }));
    } catch {}
  }, []);

  // Save settings
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(options));
  }, [options, mounted]);

  if (!mounted) return null;

  const toggle = (key) =>
    setOptions((s) => ({ ...s, [key]: !s[key] }));

  const toggleWake = () => {
    const v = !options.wakeEnabled;
    setOptions((s) => ({ ...s, wakeEnabled: v }));
    WakeWord.setEnabled?.(v);
    v ? WakeWord.start?.() : WakeWord.stop?.();
  };

  const toggleContinuous = () => {
    const v = !options.continuous;
    setOptions((s) => ({ ...s, continuous: v }));
    WakeWord.setContinuous?.(v);
  };

  return (
    <>
      <Head>
        <title>Settings — FutureOS</title>
      </Head>

      <section className="pt-28 pb-20 px-4 sm:px-6 flex justify-center bg-gradient-to-b from-white to-purple-50 dark:from-black dark:to-[#080010]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 sm:p-10 max-w-3xl w-full rounded-3xl shadow-xl border border-white/20"
        >
          <h2 className="text-3xl font-semibold text-main mb-6 text-center">
            Settings
          </h2>

          {/* Theme (fixed) */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-main mb-3 flex items-center gap-2">
              <Sun className="text-yellow-400 dark:hidden" size={20} />
              <Moon className="hidden dark:block text-purple-300" size={20} />
              Appearance
            </h3>

            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => setTheme("light")}
                className={`setting-btn ${theme === "light" ? "active" : ""}`}
              >
                ☀️ Light
              </button>

              <button
                onClick={() => setTheme("dark")}
                className={`setting-btn ${theme === "dark" ? "active" : ""}`}
              >
                🌙 Dark
              </button>

              <button
                onClick={() => setTheme("system")}
                className={`setting-btn ${theme === "system" ? "active" : ""}`}
              >
                🖥 System
              </button>
            </div>
          </div>

          {/* System */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-main mb-3 flex items-center gap-2">
              <Cpu size={18} className="text-purple-500" />
              System Preferences
            </h3>

            <div className="space-y-3">
              <ToggleRow label="Motion Effects" state={options.motion} onClick={() => toggle("motion")} />
              <ToggleRow label="Sound Effects" state={options.sound} onClick={() => toggle("sound")} />
              <ToggleRow label="Haptic Feedback" state={options.haptics} onClick={() => toggle("haptics")} />
            </div>
          </div>

          {/* AI Voice */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-main mb-3 flex items-center gap-2">
              <Mic size={18} className="text-green-500" />
              AI Voice & Wake Word
            </h3>

            <div className="space-y-3">
              <ToggleRow
                label='Enable Wake Word: "Hey Future"'
                state={options.wakeEnabled}
                onClick={toggleWake}
              />

              <ToggleRow
                label="Continuous Conversation"
                state={options.continuous}
                onClick={toggleContinuous}
              />

              <ToggleRow
                label="Voice Intro"
                state={options.voiceIntro}
                onClick={() => toggle("voiceIntro")}
              />
            </div>

            <div className="mt-5 pt-4 border-t border-white/10">
              <h4 className="text-lg font-semibold text-main mb-2">
                Wake Word Training
              </h4>
              <WakeTraining />
            </div>
          </div>

          {/* Language */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-main mb-3 flex items-center gap-2">
              <Languages size={18} className="text-blue-500" />
              Language
            </h3>

            <select
              className="input-style mt-2 w-full max-w-xs"
              value={options.language}
              onChange={(e) =>
                setOptions((s) => ({ ...s, language: e.target.value }))
              }
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="or">Odia</option>
            </select>
          </div>

          {/* Save / Reset */}
          <div className="pt-5 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(options));
                alert("Settings Saved.");
              }}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-xl font-semibold"
            >
              Save Settings
            </button>

            <button
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY);
                window.location.reload();
              }}
              className="w-full bg-white/6 border border-white/10 text-white py-2 rounded-xl hover:bg-white/8"
            >
              Reset to Default
            </button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}

function ToggleRow({ label, state, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between py-3 px-4 rounded-xl cursor-pointer bg-white/6 hover:bg-white/10 transition border border-white/20 backdrop-blur-md"
    >
      <span className="text-main font-medium">{label}</span>
      <div className={`toggle-switch ${state ? "active" : ""}`}>
        <div className="toggle-circle" />
      </div>
    </div>
  );
}
