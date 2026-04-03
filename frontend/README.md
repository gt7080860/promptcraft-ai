# PromptCraft AI 🚀

An AI-powered web application that enhances prompts, generates images, and creates variations using a smart backend pipeline.

---

## ✨ Features

- 🔹 Prompt Enhancement using Groq API (LLM)
- 🔹 Image Captioning using Vision Model (BLIP - HuggingFace)
- 🔹 AI Image Generation (Demo Mode with scalable architecture)
- 🔹 Image Variations based on generated captions
- 🔹 Full-stack integration (React + Express)

---

## 🧠 How It Works

### 1. Text Flow
User Prompt → Enhanced via Groq → Sent to Image Generator → Image Output

### 2. Image Flow
Upload Image → Caption Generated → Variations Created → Multiple Outputs

---

## 🛠 Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Node.js, Express
- **APIs Used:**
  - Groq (LLM for prompt enhancement)
  - HuggingFace (Image Captioning - BLIP)
- **Other Tools:** Axios, Multer

---

## ⚙️ Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/your-username/promptcraft-ai.git
cd promptcraft-ai

2. Backend Setup
cd server
npm install

Create .env file:
GROQ_API_KEY=your_key
HF_API_KEY=your_key

Run backend:
npm Start

3. Frontend Setup
cd client
npm install
npm run dev
📌 Notes
Image generation is currently in demo mode (simulated using placeholder images)
System is designed to be easily extended with real image generation APIs like Replicate or Stability AI
🎯 Future Improvements
Real-time image generation integration
User authentication
Prompt history tracking
UI/UX enhancements

👨‍💻 Author
Gaurav Tiwari