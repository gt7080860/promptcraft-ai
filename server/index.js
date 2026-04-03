// server/index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Import route files
import textRoutes from "./routes/text.js";
import imageRoutes from "./routes/image.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // For parsing JSON bodies

// Routes
app.use("/api/text", textRoutes);
app.use("/api/image", imageRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.send("PromptCraft AI Backend is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});