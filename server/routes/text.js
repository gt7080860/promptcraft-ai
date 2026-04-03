import express from "express";
import axios from "axios";

const router = express.Router();

/* 🔹 1. ENHANCE PROMPT (Groq) */
router.post("/enhance", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content:
              "You are an expert prompt engineer. Convert simple ideas into detailed, vivid AI image prompts.",
          },
          {
            role: "user",
            content: `Enhance this prompt: ${prompt}`,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const enhancedPrompt =
      response.data.choices[0].message.content;

    res.json({ enhancedPrompt });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Failed to enhance prompt" });
  }
});

/* 🔹 2. REMOVE generate FROM HERE ❌ */
/* (Image generation is already handled in image.js) */

export default router;