
const OpenAI = require("openai");

// OpenRouter client configuration
const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5173",
    "X-Title": "PulseWorks AI",
  },
});

// Generate an AI summary for a task
const summarizeTask = async (description) => {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("OpenRouter API key is not configured.");
  }

  if (!description || !description.trim()) {
    throw new Error("Task description is required.");
  }

  const response = await client.chat.completions.create({
    model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a professional task management assistant. Summarize task descriptions into clear, concise summaries. Preserve important actions and objectives. Return only the summary in 1-3 sentences.",
      },
      {
        role: "user",
        content: `Summarize this task:\n\n${description}`,
      },
    ],
    temperature: 0.3,
    max_tokens: 150,
  });

  const summary = response.choices?.[0]?.message?.content?.trim();

  if (!summary) {
    throw new Error("AI could not generate a task summary.");
  }

  return summary;
};

module.exports = { summarizeTask };
