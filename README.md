<div align="center">

# 🌌 Lexa: Multimodal Local AI Chatbot

[![Ollama](https://img.shields.io/badge/Ollama-Local%20LLMs-blue?style=for-the-badge&logo=ollama&logoColor=white)](https://ollama.com/)
[![Express](https://img.shields.io/badge/Express-Node.js%20Backend-black?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Modern%20UI-orange?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Lexa** is a premium, high-performance, and visually stunning local AI chatbot interface. Built on modern web technologies, it interfaces directly with **Ollama** to run powerful open-source models completely locally and privately on your machine.

![Lexa Chatbot Banner](public/images/banner.png)

</div>

---

## ✨ Features

- 🧠 **Dual Model Intelligence**: Seamlessly switch between text-based models (like `Llama 3.2`) and multimodal computer vision models (like `Moondream`).
- 👁️ **Visual Understanding (Multimodal)**: Upload, preview, and process images directly in the chat interface for image analysis, description, and visual Q&A.
- 🎙️ **Speech-to-Text (STT)**: Dictate prompts hands-free using integrated Web Speech Recognition.
- 🔊 **Text-to-Speech (TTS)**: Listen to the AI's responses narrated back to you in a clear synthetic voice.
- 🎨 **Premium Glassmorphism Design**: Experience a gorgeous, modern interface with fluid dark-mode gradients, smooth micro-animations, customizable sidebars, and responsive UI elements.
- 💬 **Session History Management**: Easily manage chat sessions, check sidebar archives, and start fresh conversations with a single click.
- 🔒 **100% Private & Local**: Zero API costs, zero data leakages. Your prompts, history, and uploaded images remain entirely on your own machine.

---

## 🛠️ Tech Stack

- **Frontend**:
  - HTML5 (Semantic Structure)
  - CSS3 (Vanilla Custom Properties, Flexbox, CSS Grid, Glassmorphism gradients)
  - JavaScript (ES6 Modules, Fetch API, DOM manipulation)
  - [FontAwesome v6](https://fontawesome.com/) (Premium iconography)
  - Browser Speech Synthesis and Web Speech Recognition API
- **Backend**:
  - [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/) (Server Framework)
  - [Ollama JS Client](https://github.com/ollama/ollama-js) (Official library for local AI interaction)
  - `cors` & `dotenv` (Environment and cross-origin security configuration)

---

## 🚀 Getting Started

### 📋 Prerequisites

Before running Lexa, make sure you have the following installed on your machine:
1. **Node.js** (v18.x or later recommended) — [Download Node.js](https://nodejs.org/)
2. **Ollama** — [Download Ollama](https://ollama.com/)

Once Ollama is installed, open your terminal and download the required AI models:

```bash
# Download Llama 3.2 for fast local text-based reasoning
ollama pull llama3.2

# Download Moondream for local computer vision and image understanding
ollama pull moondream
```

### ⚙️ Installation & Configuration

1. **Clone or Download the Project**:
   Ensure all files are in a local directory of your choice.

2. **Install Dependencies**:
   Open a terminal in the project root directory and run:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (or edit the existing one) to configure your server port:
   ```env
   PORT=3000
   ```

### 🏃 Running the Application

To start the local Express server:

```bash
# Option 1: Standard Start
npm start

# Option 2: Development Mode (auto-reloads on server.js file changes)
npm run dev
```

Once the server has successfully started, open your browser and navigate to:
```
http://localhost:3000
```

---

## 📂 Project Structure

```
AI chatbot/
├── public/                 # Frontend Static Assets
│   ├── images/
│   │   └── banner.png      # Beautiful App Banner Image
│   ├── index.html          # Main HTML structure
│   ├── script.js           # Client-side UI & speech/image integration
│   └── style.css           # Modern Glassmorphic stylesheet
├── .env                    # Environment configuration
├── package.json            # Node.js dependencies & scripts
├── server.js               # Express Server & Ollama API router
└── README.md               # You are here!
```

---

## 🎯 Usage Guide

1. **Ask a Question**: Type a prompt into the message box at the bottom, or click one of the suggested cards (e.g. "Plan a 3-day trip to Tokyo") to test it instantly.
2. **Analyze Images**: Click the **Image Icon** in the action bar to upload an image. The app will automatically switch your model to `Moondream (Vision)`. Ask the model about the image (e.g., "Describe this image" or "What is written in this picture?").
3. **Voice Typing**: Click the **Microphone Icon** and speak. The system will transcribe your voice directly into the text box.
4. **Listen to AI**: After Lexa generates a response, click the **🔊 Listen** button under its message to read it aloud.
5. **New Chat**: Click the **+ New Chat** button on the sidebar to reset the session and wipe your active history.

---

## 🤝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details (or feel free to use it in any educational/commercial projects).

<div align="center">
  <sub>Built with ❤️ using local AI and modern web design principles</sub>
</div>
