# EduReach College Chatbot

EduReach College Chatbot is a next-generation AI-first collegiate platform featuring an intelligent, context-aware AI assistant. The platform is designed with a premium, global dark-themed aesthetic and a high-performance RAG architecture. *(Note: AuraTech University is used as a sample/dummy university dataset).*

## 🚀 Key Features

*   **EduReach AI Assistant**: A sophisticated chat interface using a Retrieval-Augmented Generation (RAG) architecture powered by Google Gemini to provide instant, hallucination-free answers about campus life, admissions, and careers.
*   **Premium Dark Theme**: A high-end visual overhaul using Jet Black backgrounds, glassmorphism, and vibrant violet/rose accents across all pages.
*   **Contextual RAG Backend**: The AI references a dedicated Knowledge Base (`data.md`) to provide highly accurate information about college context (pre-configured with dummy data for AuraTech University).
*   **Automated Academic Resources**: Integrated portals for Academic Programs, live Event Calendars, and Placement Statistics.
*   **Secure Authentication**: Full JWT-based system for secure student access.

## 🛠️ Tech Stack

*   **Frontend**: React (Vite), **Tailwind CSS v4**, Framer Motion (Animations), Lucide React.
*   **Backend**: Node.js, Express.js, TypeScript.
*   **Database**: MongoDB (via Mongoose).
*   **AI Engine**: Google Gemini API (`gemini-2.0-flash` / `gemini-1.5-flash`).

## ⚙️ Local Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/theknifewind/edureach-college-chatbot.git
    cd edureach-college-chatbot
    ```
2.  **Install Dependencies**
    ```bash
    cd client && npm install
    cd ../server && npm install
    ```
3.  **Environment Setup**
    Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGODB_URI=mongodb://localhost:27017/edureach_db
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

To update the AI's internal logic about the university (tuition, mentors, events), modify `server/knowledge-base/data.md`. The EduReach assistant will ingest changes immediately!
