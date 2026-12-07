const summarizeTask = async (req, res) => {
  try {
    const { title, description, priority, status } = req.body;

    // Validate input
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Task title and description are required",
      });
    }

    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      title.length > 200 ||
      description.length > 3000
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task details or input too long",
      });
    }

    // Check API configuration
    if (!process.env.OPENROUTER_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "OpenRouter API key is not configured",
      });
    }

    // Send request to OpenRouter
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are a task management assistant. Generate concise, clear summaries of tasks. Include the main objective, important details, and suggested next action. Do not invent information.",
            },
            {
              role: "user",
              content: `
                Summarize this task:

                Title: ${title}
                Description: ${description}
                Priority: ${priority || "Not specified"}
                Status: ${status || "Not specified"}

                Provide a short and useful summary.
              `,
            },
          ],
          temperature: 0.5,
          max_tokens: 250,
        }),
      }
    );

    const data = await response.json();

    // Handle OpenRouter errors
    if (!response.ok) {
      console.error("OpenRouter error:", data);

      return res.status(502).json({
        success: false,
        message: "AI summarization service is currently unavailable",
      });
    }

    const summary = data.choices?.[0]?.message?.content;

    if (!summary) {
      return res.status(502).json({
        success: false,
        message: "AI did not return a valid summary",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task summarized successfully",
      data: {
        summary: summary.trim(),
      },
    });
  } catch (error) {
    console.error("AI summarization error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate task summary",
    });
  }
};

module.exports = { summarizeTask };