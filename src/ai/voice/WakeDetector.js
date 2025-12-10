// WakeDetector.js — Lightweight wake word listener ("Hey Future")

export default class WakeDetector {
  constructor({ onWake, lang = "en-IN" }) {
    this.onWake = onWake;
    this.lang = lang;

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.engine = new SR();
    this.engine.lang = lang;
    this.engine.continuous = false;
    this.engine.interimResults = false;

    this.active = false;

    this.engine.onresult = (e) => {
      const text = e.results[0][0].transcript.toLowerCase();
      if (text.includes("hey future") || text.includes("hey feature")) {
        this.onWake();
      }
    };

    this.engine.onend = () => {
      if (this.active) this.start();
    };
  }

  start() {
    try {
      this.active = true;
      this.engine.start();
    } catch {}
  }

  stop() {
    this.active = false;
    try {
      this.engine.stop();
    } catch {}
  }
}
