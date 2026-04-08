# EduReach: AI-Powered College Platform

EduReach is a next-generation collegiate platform featuring an intelligent, context-aware AI Concierge. It is designed to assist students with admissions, course timelines, placement statistics, and campus life queries using a Retrieval-Augmented Generation (RAG) architecture powered by Google Gemini.

## 🚀 Features

* **Agentic AI Chatbot**: Real-time Chat Widget that dynamically parses complex queries using Gemini 2.5 Flash and streams Markdown-formatted responses.
* **Contextual RAG Backend**: The AI references a dedicated Knowledge Base (`data.md`) to provide highly accurate, hallucination-free answers about AuraTech University.
* **Modern Frontend Architecture**: Built with React, TypeScript, and Tailwind CSS. Features dynamic routing for Academic Programs, Event Calendars, and Placement Statistics.
* **Authentication Secure**: Full JWT-based Login and Registration system to restrict confidential campus information and chat access.
* **Fault-Tolerant Engine**: Implements exponential back-off and retry looping to seamlessly catch and recover from external LLM quota limits/high-demand dropouts.

## 🛠️ Tech Stack

* **Frontend**: React (Vite), Tailwind CSS v4, Lucide React (Icons), React-Router, React-Markdown.
* **Backend**: Node.js, Express.js, TypeScript.
* **Database**: MongoDB (via Mongoose).
* **AI Provider**: Google Gemini API (`gemini-2.5-flash`).

## ⚙️ Local Setup

1. **Clone the Repository**
2. **Install Dependencies**
   Navigate to both the `client` and `server` folders and install the required npm packages:
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```
3. **Environment Setup**
   Create a `.env` file in the `server` directory and configure the following:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/edureach_db
   JWT_SECRET=your_super_secret_key
   CLIENT_URL=http://localhost:5173
   GEMINI_API_KEY=your_google_gemini_api_key
   ```
4. **Boot up the Application**
   Open two terminals.
   In Terminal 1 (Backend):
   ```bash
   cd server
   npm run dev
   ```
   In Terminal 2 (Frontend):
   ```bash
   cd client
   npm run dev
   ```
5. **Visit the App**
   Open your browser and navigate to `http://localhost:5173`. Make sure MongoDB Compass is running locally if testing DB connections!

## 🧠 Modifying the AI Knowledge Base
To update what the AI knows about the college (tuition, mentors, departments, events), simply modify the `server/knowledge-base/data.md` file. The backend will automatically ingest this updated context on its next request!
