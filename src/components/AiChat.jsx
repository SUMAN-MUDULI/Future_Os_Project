import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import LocalBrain from "../ai/local/LocalBrain";
import OnlineAIClient from "../ai/online/OnlineAIClient";

export default function AiChat({ open, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // VOICE HANDLER
  useEffect(() => {
    const handler = (e) => {
      sendMessage(e.detail.text);
    };

    window.addEventListener("future:voiceResult", handler);
    return () => window.removeEventListener("future:voiceResult", handler);
  }, []);

  // SEND MESSAGE
  const sendMessage = async (text) => {
    if (!text || !text.trim()) return;

    setMessages((m) => [...m, { from: "user", text }]);

    // 1) Local Brain First
    const local = LocalBrain.handle(text);
    if (local) {
      setMessages((m) => [...m, { from: "ai", text: local }]);
      return;
    }

    // 2) Cloud AI Fallback
    const reply = await OnlineAIClient.ask(text);

    // ensure it's a string
    const safe = typeof reply === "string" ? reply : JSON.stringify(reply);

    setMessages((m) => [...m, { from: "ai", text: safe }]);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[998]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="fixed bottom-32 right-10 w-80 sm:w-96 rounded-2xl glass p-4 z-[999] border border-white/20"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
          >
            <h3 className="text-lg font-bold text-main mb-2">Future AI</h3>

            {/* MESSAGES */}
            <div className="max-h-64 overflow-y-auto space-y-2 mb-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-xl ${
                    m.from === "user"
                      ? "bg-purple-500/20 text-purple-200 self-end"
                      : "bg-white/10 text-white"
                  }`}
                >
                  {String(m.text)}
                </div>
              ))}
            </div>

            {/* INPUT FIELD */}
            <div className="flex gap-2">
              <input
                className="flex-1 p-2 rounded-xl bg-white/10 text-white outline-none"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && (sendMessage(input), setInput(""))
                }
                placeholder="Ask something…"
              />
              <button
                onClick={() => {
                  sendMessage(input);
                  setInput("");
                }}
                className="px-3 bg-purple-600 text-white rounded-xl"
              >
                ➤
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
