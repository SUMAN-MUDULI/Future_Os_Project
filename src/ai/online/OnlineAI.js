// src/ai/online/OnlineAI.js

export async function askGroqAI(prompt) {
  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-70b-versatile",  // NEW MODEL ✔
        messages: [
          { role: "system", content: "You are FutureOS AI Assistant. Keep replies short and helpful." },
          { role: "user", content: prompt },
        ],
        temperature: 0.2,
        max_tokens: 200,
      }),
    });

    const raw = await r.text();
    if (!r.ok) throw new Error(raw);

    const data = JSON.parse(raw);
    const msg = data?.choices?.[0]?.message?.content;
    return msg || "I’m not sure.";
  } catch (err) {
    console.error("GROQ ERROR:", err);
    return "AI server error. Try again later.";
  }
}
