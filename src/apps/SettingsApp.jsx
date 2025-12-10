import { useEffect, useState } from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Cpu, Mic, Moon, Sun, Radio, Save, RotateCcw } from "lucide-react";
import { WakeWord } from "../ai/voice/WakeWord"; // keep named import as your project uses
// If you have a WakeTraining component, import it. Fallback to a placeholder.
let WakeTraining = null;
try {
  // defensive import (will fail SSR safe if not present)
  // eslint-disable-next-line
  WakeTraining = require("../components/WakeTraining").default;
} catch (e) {
  WakeTraining = () => (
    <div className="text-sm text-main/60 italic">Wake training component not installed.</div>
  );
}

const STORAGE_KEY = "futureos:settings:v2";

export default function SettingsApp({ className = "" }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [opts, setOpts] = useState({
    theme: "system", // light | dark | system
    motion: true,
    sound: true,
    haptics: false,
    language: "en",
    wakeEnabled: true,
    continuous: false,
    voiceIntro: true,
  });

  useEffect(() => {
    setMounted(true);

    // load saved settings
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setOpts((o) => ({ ...o, ...parsed }));
        if (parsed.theme) setTheme(parsed.theme);
        // sync WakeWord if present
        if (window && window.WakeWord) {
          // nothing - prefer WakeWord API below
        }
      }
    } catch (e) {
      console.warn("Settings load failed", e);
    }

    // sync from WakeWord store if available
    try {
      const w = WakeWord.getSettings?.() || {};
      setOpts((o) => ({ ...o, wakeEnabled: w.enabled ?? o.wakeEnabled, continuous: w.continuous ?? o.continuous }));
    } catch (e) {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // persist on change
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(opts));
    } catch (e) {
      console.warn("Save failed", e);
    }
  }, [opts, mounted]);

  // apply theme instantly
  useEffect(() => {
    if (!mounted) return;
    setTheme(opts.theme || "system");
  }, [opts.theme, mounted, setTheme]);

  // WakeWord side effects
  useEffect(() => {
    try {
      WakeWord.setEnabled?.(opts.wakeEnabled);
      WakeWord.setContinuous?.(opts.continuous);
    } catch (e) {
      // ignore if WakeWord not fully implemented
    }
  }, [opts.wakeEnabled, opts.continuous]);

  // handlers
  const toggle = (key) => setOpts((s) => ({ ...s, [key]: !s[key] }));
  const update = (key, val) => setOpts((s) => ({ ...s, [key]: val }));

  const resetDefaults = () => {
    const def = {
      theme: "system",
      motion: true,
      sound: true,
      haptics: false,
      language: "en",
      wakeEnabled: true,
      continuous: false,
      voiceIntro: true,
    };
    setOpts(def);
    try {
      localStorage.removeItem(STORAGE_KEY);
      WakeWord.setEnabled?.(def.wakeEnabled);
      WakeWord.setContinuous?.(def.continuous);
    } catch (e) {}
  };

  const saveNow = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(opts));
      // small visual feedback
      alert("Settings saved locally.");
    } catch (e) {
      alert("Save failed.");
    }
  };

  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>Settings — FutureOS</title>
      </Head>

      <div className={`min-h-screen p-6 md:p-10 ${className}`}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto glass p-6 md:p-8 rounded-3xl shadow-xl border border-white/10"
        >
          <header className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-main">Settings</h1>
              <p className="text-sm text-main/60">Personalize FutureOS behaviour</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={saveNow}
                className="px-3 py-2 rounded-lg bg-purple-600 text-white flex items-center gap-2"
              >
                <Save size={16} /> Save
              </button>
              <button
                onClick={resetDefaults}
                className="px-3 py-2 rounded-lg bg-white/6 border border-white/10 text-main"
              >
                <RotateCcw size={16} /> Reset
              </button>
            </div>
          </header>

          {/* Appearance */}
          <section className="mb-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
              <Sun size={18} className="text-yellow-400 dark:hidden" />
              <Moon size={18} className="hidden dark:block text-purple-300" />
              Appearance
            </h3>

            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => update("theme", "light")}
                className={`px-4 py-2 rounded-xl ${opts.theme === "light" ? "bg-purple-600 text-white" : "bg-white/6"}`}
                aria-pressed={opts.theme === "light"}
              >
                ☀️ Light
              </button>

              <button
                onClick={() => update("theme", "dark")}
                className={`px-4 py-2 rounded-xl ${opts.theme === "dark" ? "bg-purple-600 text-white" : "bg-white/6"}`}
                aria-pressed={opts.theme === "dark"}
              >
                🌙 Dark
              </button>

              <button
                onClick={() => update("theme", "system")}
                className={`px-4 py-2 rounded-xl ${opts.theme === "system" ? "bg-purple-600 text-white" : "bg-white/6"}`}
                aria-pressed={opts.theme === "system"}
              >
                🖥 System
              </button>
            </div>
          </section>

          {/* System prefs */}
          <section className="mb-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
              <Cpu size={18} className="text-purple-500" /> System Preferences
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ToggleRow label="Enable Motion Effects" checked={!!opts.motion} onToggle={() => toggle("motion")} />
              <ToggleRow label="Enable Sound Effects" checked={!!opts.sound} onToggle={() => toggle("sound")} />
              <ToggleRow label="Enable Haptic Feedback" checked={!!opts.haptics} onToggle={() => toggle("haptics")} />
              <div className="p-3 rounded-xl bg-white/5 border border-white/8 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Language</div>
                  <div className="text-xs text-main/60">Choose UI language</div>
                </div>
                <select
                  value={opts.language}
                  onChange={(e) => update("language", e.target.value)}
                  className="ml-4 bg-transparent outline-none text-sm"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="or">Odia</option>
                </select>
              </div>
            </div>
          </section>

          {/* AI Voice */}
          <section className="mb-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
              <Mic size={18} className="text-green-500" /> AI Voice & Wake Word
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ToggleRow
                label='Enable Wake Word: "Hey Future"'
                checked={!!opts.wakeEnabled}
                onToggle={() => {
                  toggle("wakeEnabled");
                  try {
                    WakeWord.setEnabled?.(!opts.wakeEnabled);
                    if (!opts.wakeEnabled) WakeWord.start?.();
                    else WakeWord.stop?.();
                  } catch (e) {}
                }}
              />

              <ToggleRow
                label="Continuous Conversation Mode"
                checked={!!opts.continuous}
                onToggle={() => {
                  toggle("continuous");
                  try {
                    WakeWord.setContinuous?.(!opts.continuous);
                  } catch (e) {}
                }}
              />

              <ToggleRow
                label="Voice Intro (AI speaks on wake)"
                checked={!!opts.voiceIntro}
                onToggle={() => toggle("voiceIntro")}
              />

              {/* Wake training / UI */}
              <div className="p-3 rounded-xl bg-white/5 border border-white/8">
                <div className="text-sm font-medium mb-2">Wake Word Training</div>
                <div className="text-xs text-main/60 mb-3">
                  Personalize the wake word by recording 2–3 short samples (optional).
                </div>
                <WakeTraining />
              </div>
            </div>
          </section>

          {/* Footer actions */}
          <footer className="mt-4 flex items-center justify-between">
            <div className="text-sm text-main/60">Changes saved locally — no cloud required.</div>
            <div className="flex items-center gap-2">
              <button onClick={saveNow} className="px-4 py-2 rounded-lg bg-purple-600 text-white">Save</button>
              <button onClick={resetDefaults} className="px-3 py-2 rounded-lg bg-white/6">Reset</button>
            </div>
          </footer>
        </motion.div>
      </div>
    </>
  );
}

/* ---------------------------
   ToggleRow (inside file)
   accessible + animated
----------------------------*/
function ToggleRow({ label, checked, onToggle }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" ? onToggle() : null)}
      onClick={onToggle}
      className="p-3 rounded-xl bg-white/5 border border-white/8 flex items-center justify-between cursor-pointer"
      aria-pressed={!!checked}
    >
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-main/60">Toggle</div>
      </div>

      <motion.div
        initial={false}
        animate={checked ? { backgroundColor: "#7c3aed" } : { backgroundColor: "rgba(255,255,255,0.06)" }}
        className="w-12 h-6 rounded-full p-1 relative"
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 700, damping: 30 }}
          className="w-4 h-4 rounded-full bg-white shadow"
          style={{ transform: checked ? "translateX(20px)" : "translateX(0px)" }}
        />
      </motion.div>
    </div>
  );
}
