# AuraTech: Premium AI-First Campus Platform

AuraTech is a next-generation collegiate platform for **AuraTech University**, featuring **EduReach**, an intelligent, context-aware AI assistant. The platform is designed with a premium, global dark-themed aesthetic and high-performance agentic architecture.

## 🚀 Key Features

*   **EduReach AI Assistant**: A sophisticated chat interface rebranded for AuraTech. It uses a Retrieval-Augmented Generation (RAG) architecture powered by Google Gemini to provide instant, hallucination-free answers about campus life, admissions, and careers.
*   **Premium Dark Theme**: A high-end visual overhaul using Jet Black backgrounds, glassmorphism, and vibrant violet/rose accents across all pages.
*   **Contextual RAG Backend**: The AI references a dedicated Knowledge Base (`data.md`) to provide highly accurate information about AuraTech University's specific context.
*   **Automated Academic Resources**: Integrated portals for Academic Programs, live Event Calendars, and Placement Statistics.
*   **Secure Authentication**: Full JWT-based system for secure student access.

## 🛠️ Tech Stack

*   **Frontend**: React (Vite), **Tailwind CSS v4**, Framer Motion (Animations), Lucide React.
*   **Backend**: Node.js, Express.js, TypeScript.
*   **Database**: MongoDB (via Mongoose).
*   **AI Engine**: Google Gemini API (`gemini-2.0-flash` / `gemini-1.5-flash`).

## ⚙️ Local Setup

1.  **Clone the Repository**
2.  **Install Dependencies**
    ```bash
    cd client && npm install
    cd ../server && npm install
    ```
3.  **Environment Setup**
    Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://localhost:27017/auratech_db
    JWT_SECRET=your_super_secret_key
    CLIENT_URL=http://localhost:5173
    GEMINI_API_KEY=your_google_gemini_api_key
    ```
4.  **Boot up the Application**
    - **Backend**: `cd server && npm run dev`
    - **Frontend**: `cd client && npm run dev`
5.  **Visit the App**
    Navigate to `http://localhost:5173`. Make sure MongoDB is running!

## 🧠 Modifying Knowledge Base
To update the AI's internal logic about AuraTech (tuition, mentors, events), modify `server/knowledge-base/data.md`. The EduReach assistant will ingest changes immediately!

---
*Built with ❤️ for the AuraTech University Community.*
