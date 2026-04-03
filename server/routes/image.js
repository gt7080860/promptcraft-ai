import 'dotenv/config';
import express from "express";
import multer from "multer";
import axios from "axios";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

/* 🔹 1. ANALYZE IMAGE (Vision + Groq Enhancement) */
router.post("/analyze", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: "File is required" });
    }

    let caption = "";

    /* 🧠 STEP 1: REAL IMAGE CAPTION (HuggingFace BLIP) */
    try {
      const hfResponse = await axios.post(
        "https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-base",
        file.buffer,
        {
          headers: {
            Authorization: `Bearer ${process.env.HF_API_KEY}`,
            "Content-Type": "application/octet-stream",
          },
        }
      );

      caption = hfResponse.data?.[0]?.generated_text || "";
    } catch (err) {
      console.error("HF Error:", err.response?.data || err.message);
    }

    /* 🤖 STEP 2: ENHANCE CAPTION USING GROQ */
    if (caption) {
      try {
        const groqResponse = await axios.post(
          "https://api.groq.com/openai/v1/chat/completions",
          {
            model: "llama-3.1-8b-instant",
            messages: [
              {
                role: "system",
                content:
                  "You are an expert visual describer. Improve this image caption into a detailed, vivid prompt.",
              },
              {
                role: "user",
                content: caption,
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

        caption =
          groqResponse.data?.choices?.[0]?.message?.content ||
          caption;

      } catch (err) {
        console.error("Groq Error:", err.response?.data || err.message);
      }
    }

    /* 🔁 FALLBACK (if APIs fail) */
    if (!caption) {
      caption = `An artistic image showing ${file.originalname
        .replace(/\.[^.]+$/, "")
        .replace(/[_-]/g, " ")} with rich details and balanced composition`;
    }

    res.json({
      success: true,
      caption
    });

  } catch (err) {
    console.error("Analyze Error:", err);
    res.status(500).json({ error: "Failed to analyze image" });
  }
});

/* 🔹 2. GENERATE IMAGE (DUMMY WORKING) */
router.post("/generate", async (req, res) => {
  try {
    const { prompt, style } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const finalPrompt = style ? `${prompt}, ${style} style` : prompt;

    const images = [
      "https://picsum.photos/seed/prompt1/512/512",
      "https://picsum.photos/seed/prompt2/512/512",
      "https://picsum.photos/seed/prompt3/512/512"
    ];

    const imageUrl = images[Math.floor(Math.random() * images.length)];

    res.json({
      success: true,
      imageUrl,
      promptUsed: finalPrompt,
      note: "Demo mode (image generation simulated)"
    });

  } catch (err) {
    console.error("Generate Error:", err);
    res.status(500).json({ error: "Image generation failed" });
  }
});

/* 🔹 3. VARIATIONS (DUMMY WORKING) */
router.post("/variations", async (req, res) => {
  try {
    const { caption } = req.body;

    if (!caption) {
      return res.status(400).json({ error: "Caption is required" });
    }

    const images = [
      "https://picsum.photos/seed/var1/512/512",
      "https://picsum.photos/seed/var2/512/512",
      "https://picsum.photos/seed/var3/512/512",
      "https://picsum.photos/seed/var4/512/512"
    ];

    res.json({
      success: true,
      images,
      basedOn: caption,
      note: "Demo mode (variations simulated)"
    });

  } catch (err) {
    console.error("Variations Error:", err);
    res.status(500).json({ error: "Variations failed" });
  }
});

export default router;