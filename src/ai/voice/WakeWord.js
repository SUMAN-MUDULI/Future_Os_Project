// src/ai/voice/WakeWord.js
// Lightweight transcript-matching wake word detector (SSR safe)

const isBrowser = typeof window !== "undefined";
const STORAGE = "future:wake_settings_v1";

class WakeWordDetector {
  constructor() {
    this.recognition = null;
    this.active = false;
    this.settings = {
      enabled: true,
      continuous: false,
      phrases: ["hey future", "hi future", "hello future"],
    };
    if (isBrowser) this._load();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) this.settings = { ...this.settings, ...JSON.parse(raw) };
    } catch (e) {}
  }
  _save() {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(this.settings));
    } catch (e) {}
  }

  init({ onWake } = {}) {
    if (!isBrowser) return;
    if (this.recognition) return;
    this.onWake = onWake;
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) {
      console.warn("SpeechRecognition not supported");
      return;
    }
    this.recognition = new Speech();
    this.recognition.lang = "en-IN";
    this.recognition.interimResults = true;
    this.recognition.continuous = true;

    this.recognition.onresult = (ev) => {
      if (!this.settings.enabled) return;
      let transcript = "";
      for (let i = 0; i < ev.results.length; i++) {
        transcript += ev.results[i][0].transcript.toLowerCase();
      }
      for (const p of this.settings.phrases) {
        if (transcript.includes(p)) {
          // notify
          window.dispatchEvent(new CustomEvent("future:wake", { detail: { phrase: p, transcript } }));
          this.onWake?.({ phrase: p, transcript });
          // temporarily stop if not continuous
          if (!this.settings.continuous) {
            try { this.recognition.stop(); } catch {}
            setTimeout(() => { if (this.active) try { this.recognition.start(); } catch {} }, 900);
          }
          return;
        }
      }
    };

    this.recognition.onend = () => {
      if (this.active && this.settings.enabled) {
        setTimeout(() => { try { this.recognition.start(); } catch {} }, 250);
      }
    };

    this.recognition.onerror = (e) => {
      console.warn("WakeWord error", e);
      if (this.active) setTimeout(() => this.start(), 800);
    };
  }

  start() {
    if (!isBrowser) return;
    if (!this.recognition) this.init();
    if (this.active) return;
    this.active = true;
    try { this.recognition.start(); } catch {}
  }

  stop() {
    this.active = false;
    try { this.recognition?.stop(); } catch {}
  }

  setEnabled(v) {
    this.settings.enabled = !!v;
    this._save();
    if (v) this.start(); else this.stop();
  }
  setContinuous(v) {
    this.settings.continuous = !!v;
    this._save();
  }
  addPhrase(p) {
    p = (p || "").trim().toLowerCase();
    if (!p) return;
    if (!this.settings.phrases.includes(p)) this.settings.phrases.push(p);
    if (this.settings.phrases.length > 12) this.settings.phrases = this.settings.phrases.slice(-12);
    this._save();
  }
  removePhrase(p) {
    this.settings.phrases = this.settings.phrases.filter((x) => x !== p);
    this._save();
  }
  getSettings() { return { ...this.settings }; }
}

export const WakeWord = new WakeWordDetector();
