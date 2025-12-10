import { askGroqAI } from "./OnlineAI";

const OnlineAIClient = {
  async ask(text) {
    try {
      const reply = await askGroqAI(text); // ALWAYS STRING NOW
      return reply;
    } catch (e) {
      console.error("OnlineAIClient error:", e);
      return "Network error.";
    }
  },
};

export default OnlineAIClient;
