// /pages/api/ai.js — GROQ Cloud Route
// Requires: GROQ_API_KEY in .env.local

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Only POST allowed" });

  const { prompt } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: "Missing prompt" });
  }

  const GROQ_KEY = process.env.GROQ_API_KEY;
  if (!GROQ_KEY) {
    return res.status(500).json({
      error: "Missing GROQ_API_KEY in .env.local",
    });
  }

  try {
    // GROQ’s fastest stable model (Mistral-based)
    const model = "mixtral-8x7b-32768";

    const payload = {
      model,
      messages: [
        {
          role: "system",
          content:
            "You are FutureOS AI Assistant. Reply short, smart, helpful, and natural.",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 250,
      temperature: 0.3,
    };

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("GROQ ERROR:", data);
      return res.status(response.status).json({ error: data });
    }

    const text = data?.choices?.[0]?.message?.content || "";

    return res.status(200).json({ text });
  } catch (err) {
    console.error("GROQ ERROR:", err);
    return res.status(500).json({ error: err.message });
  }
}
