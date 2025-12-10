// src/ai/voice/VoiceEngine.js
// Simple browser VoiceEngine: STT wrapper + TTS + beep
const isBrowser = typeof window !== "undefined";

export default class VoiceEngine {
  constructor({ lang = "en-IN", onStart, onEnd, onResult, onError } = {}) {
    this.lang = lang;
    this.recognition = null;
    this.listening = false;
    this.onStart = onStart;
    this.onEnd = onEnd;
    this.onResult = onResult;
    this.onError = onError;
    this._initRecognition();
  }

  _initRecognition() {
    if (!isBrowser) return;
    const Speech =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) {
      console.warn("SpeechRecognition not supported in this browser.");
      return;
    }
    this.recognition = new Speech();
    this.recognition.lang = this.lang;
    this.recognition.interimResults = false;
    this.recognition.continuous = false;

    this.recognition.onstart = () => {
      this.listening = true;
      this.onStart?.();
    };
    this.recognition.onend = () => {
      this.listening = false;
      this.onEnd?.();
    };
    this.recognition.onerror = (e) => {
      this.onError?.(e);
    };
    this.recognition.onresult = (ev) => {
      try {
        const text = Array.from(ev.results)
          .map((r) => r[0].transcript)
          .join(" ")
          .trim();
        this.onResult?.({ text, raw: ev });
      } catch (e) {
        this.onError?.(e);
      }
    };
  }

  async requestMicPermission() {
    if (!isBrowser) return Promise.resolve();
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      return;
    } catch (e) {
      throw e;
    }
  }

  start() {
    if (!this.recognition) this._initRecognition();
    if (!this.recognition) return;
    try {
      this.recognition.start();
    } catch (e) {
      // ignore start race errors
      setTimeout(() => {
        try { this.recognition.start(); } catch {}
      }, 250);
    }
  }

  stop() {
    try {
      this.recognition?.stop();
    } catch {}
  }

  speak(text, { lang = this.lang, rate = 1, pitch = 1 } = {}) {
    if (!isBrowser || !("speechSynthesis" in window)) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = rate;
      u.pitch = pitch;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {
      console.warn("TTS failed", e);
    }
  }

  static playBeep() {
    if (!isBrowser) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.value = 0.0001;
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      // fade in/out
      g.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.02);
      setTimeout(() => {
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        o.stop(ctx.currentTime + 0.09);
      }, 120);
    } catch (e) {}
  }
}
