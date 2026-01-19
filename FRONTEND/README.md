# AI Website Builder

**AI Website Builder** is a modern, full-stack web application that leverages local Large Language Models (LLMs) to generate production-ready websites from natural language prompts. It features a sleek, dark-themed UI with live preview capabilities, code inspection, and instant file export.

## ✨ Key Features

- **🗣️ Natural Language to Code**: Transform simple text prompts into complete, styled HTML/CSS websites.
- **👀 Live Preview**: Instantly view the generated website in a secure sandbox environment.
- **📝 Code Inspector**: View, copy, and analyze the generated source code.
- **💾 Export**: Download your generated website as a fully functional `.html` file with a single click.
- **📜 History**: Access previous prompts and generated results in the sidebar.
- **🔒 Local AI**: Powered by **Ollama**, ensuring complete privacy and offline capability (no API keys required).

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React

### Backend
- **Server**: FastAPI (Python)
- **AI Integration**: Custom Ollama integration script
- **LLM**: Supports local models like `qwen2.5:14b`, `llama3`, etc.

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+)
- **Python** (v3.10+)
- **Ollama** (installed and running)

### 1. Setup Backend & AI

1. Install [Ollama](https://ollama.com/) and pull a model (default is `qwen2.5:14b`):
   ```bash
   ollama pull qwen2.5:14b
   ```

2. Navigate to the `BACKEND` directory:
   ```bash
   cd BACKEND
   ```

3. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # Mac/Linux
   source venv/bin/activate
   ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Start the backend server:
   ```bash
   python main.py
   ```
   The backend will run on `http://localhost:8000`.

### 2. Setup Frontend

1. Open a new terminal and navigate to the `FRONTEND` directory:
   ```bash
   cd FRONTEND
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and go to `http://localhost:5173`.

## 💡 Usage

1. Type a prompt like *"Create a landing page for a coffee shop with a hero section and a menu grid"* into the input box.
2. Watch as the AI generates the code and renders the preview instantly.
3. Switch to **Code View** to inspect the HTML/CSS.
4. Click **Export** to save your new website!

## 📄 License
MIT
