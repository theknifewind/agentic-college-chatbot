import fs from 'fs';
import path from 'path';

interface ChatMessage {
  role: 'user' | 'agent' | 'model';
  content: string;
}

export const queryKnowledgeBase = async (messages: ChatMessage[]): Promise<string> => {
  try {
    const kbPath = path.join(process.cwd(), 'knowledge-base', 'data.md');
    let context = "No formal college context provided.";
    if (fs.existsSync(kbPath)) {
      context = fs.readFileSync(kbPath, 'utf8');
    }
    
    if (!process.env.GEMINI_API_KEY) {
      return "[RAG Mock System Output]: My AI brain is currently disconnected since GEMINI_API_KEY is missing from the server environment file.";
    }

    const contents = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
    }));

    // Gemini API strictly requires that the conversation history begins with a user message.
    while (contents.length > 0 && contents[0]?.role === 'model') {
        contents.shift();
    }

    const systemInstruction = `You are the friendly and intelligent AI Assistant for AuraTech University. Your name is EduReach.
You must strictly answer any questions based on the following Knowledge Base Context. If the answer is not contained in the context, politely inform the student that you don't have that information. Always be professional, crisp, and welcoming.

**Knowledge Base Context:**
${context}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`;
    
    let retryCount = 0;
    while (retryCount < 4) {
      const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents: contents,
              generationConfig: { temperature: 0.2 }
          })
      });

      if (!response.ok) {
          if (response.status === 503 || response.status === 429) {
              retryCount++;
              if (retryCount >= 4) {
                  throw new Error("Gemini API is severely overloaded right now. Please try again in 5 minutes.");
              }
              await new Promise(resolve => setTimeout(resolve, 1500 * retryCount));
              continue;
          }
          const errorData = await response.json();
          throw new Error(errorData.error?.message || response.statusText);
      }

      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || "I was unable to formulate a response.";
    }
    throw new Error("Failed to connect after retries.");

  } catch (error: any) {
    console.error("RAG Error", error);
    return `Sorry, I encountered an internal error analyzing the knowledge base. [Details: ${error?.message || String(error)}]`;
  }
}
