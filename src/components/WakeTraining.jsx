// src/components/WakeTraining.jsx
import { useEffect, useState, useRef } from "react";
import { Check, Mic, Trash } from "lucide-react";
import { WakeWord } from "../ai/voice/WakeWord";

const MAX_RECORDS = 3;

export default function WakeTraining() {
  const [records, setRecords] = useState([]); // stored transcripts
  const [listeningIndex, setListeningIndex] = useState(-1);
  const recRef = useRef(null);

  // create speech recognition instance (browser-only)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) return;
    const r = new Speech();
    r.lang = "en-IN";
    r.interimResults = false;
    r.onresult = (ev) => {
      let text = "";
      for (let i = 0; i < ev.results.length; i++) {
        text += ev.results[i][0].transcript;
      }
      // add transcript for current index
      setRecords((prev) => {
        const copy = [...prev];
        copy[listeningIndex] = text;
        return copy;
      });
      setListeningIndex(-1);
    };
    r.onerror = () => {
      setListeningIndex(-1);
      // keep going
    };
    recRef.current = r;
    return () => {
      try {
        r.stop();
      } catch {}
    };
  }, [listeningIndex]);

  const startRecord = async (i) => {
    if (!recRef.current) return alert("SpeechRecognition not supported in this browser.");
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setListeningIndex(i);
      recRef.current.start();
    } catch (e) {
      alert("Mic permission required.");
    }
  };

  const addBlank = () => {
    if (records.length >= MAX_RECORDS) return;
    setRecords((s) => [...s, ""]);
  };

  const clearAll = () => setRecords([]);

  const saveTraining = () => {
    // Register each non-empty transcript as a wake phrase
    const phrases = records.filter(Boolean).map((s) => s.trim().toLowerCase()).slice(0, 12);
    phrases.forEach((p) => WakeWord.addPhrase?.(p));
    alert("Saved wake word samples. Future will react to these phrases.");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <button
          onClick={addBlank}
          className="px-3 py-1 rounded-md bg-white/6 border border-white/10"
        >
          Add sample
        </button>
        <button
          onClick={saveTraining}
          className="px-3 py-1 rounded-md bg-green-600 text-white"
          disabled={records.filter(Boolean).length === 0}
        >
          <Check size={16} className="inline-block mr-1" /> Save Samples
        </button>
        <button
          onClick={clearAll}
          className="px-3 py-1 rounded-md bg-white/6 border border-white/10"
        >
          <Trash size={16} className="inline-block mr-1" /> Clear
        </button>
      </div>

      <div className="space-y-2">
        {records.length === 0 && (
          <div className="text-sm text-main/70">No samples yet — add and record 2–3 phrases.</div>
        )}

        {records.map((t, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex-1 p-2 rounded-md bg-white/6 border border-white/10">
              <div className="text-sm">{t || <span className="opacity-60">— empty —</span>}</div>
            </div>

            <button
              onClick={() => startRecord(i)}
              className={`px-3 py-2 rounded-md ${listeningIndex === i ? "bg-red-500 text-white" : "bg-white/6"}`}
            >
              <Mic size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="text-xs text-main/70">Tip: Say "Hey Future" or your own phrase clearly when recording.</div>
    </div>
  );
}
