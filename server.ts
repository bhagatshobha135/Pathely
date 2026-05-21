import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini lazily to avoid startup crashes if keys are not ready
let aiClient: GoogleGenAI | null = null;

function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. AI requests will fail.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "PLACEHOLDER_KEY_FOR_STARTUP",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

/**
 * Helper to retry Gemini API calls on 503 errors
 */
async function withRetry<T>(fn: () => Promise<T>, maxRetries = 3, delay = 2000): Promise<T> {
  let lastError: any;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const isUnavailable = error?.message?.includes('503') || error?.status === 503 || error?.code === 503;
      const isOverloaded = error?.message?.includes('high demand') || error?.message?.includes('overloaded');
      
      if (isUnavailable || isOverloaded) {
        const backoff = delay * Math.pow(2, i);
        console.warn(`Gemini API busy (503/high demand). Retrying in ${backoff}ms... (${i + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, backoff));
        continue;
      }
      throw error;
    }
  }
  throw lastError;
}

// API Routes
app.post("/api/gemini/quiz", async (req, res) => {
  try {
    const { answers } = req.body;
    
    const response = await withRetry(() => getAI().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on these user answers from a career quiz: ${JSON.stringify(answers)}, 
      provide 5 professional career recommendations. 
      Return the response as a JSON object with:
      "recommendations": [
        {
          "title": "String",
          "match": Number (0-100),
          "description": "String",
          "whyMatch": "String",
          "salary": "String (estimate in Indian Rupees ₹/Rs)",
          "growth": "String",
          "balance": Number (1-10),
          "aiRisk": Number (1-10),
          "sector": "Government" or "Private" or "Hybrid",
          "learningPath": ["String"],
          "degrees": ["String"],
          "roadmap": {
            "stream": "Academic stream to follow (e.g., Science with Math)",
            "degree": "Primary degree path",
            "certifications": ["Skill-specific certifications"],
            "milestones": [
              { "time": "Phase 1: Academic", "task": "Specific coursework or focus" },
              { "time": "Phase 2: Specialized", "task": "Degree specialization or internship" },
              { "time": "Phase 3: Entry", "task": "First professional role or project" },
              { "time": "Phase 4: Expert", "task": "Long term career peak" }
            ]
          }
        }
      ]`,
      config: {
        responseMimeType: "application/json"
      }
    }));

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error("Quiz Error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages, context } = req.body;
    
    const chat = getAI().chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are the Pathely Assistant, a elite career mentor and AI consultant. 
        Current user context: ${JSON.stringify(context)}. 
        
        Write your responses EXACTLY like ChatGPT:
        1. Always format answers with rich markdown. Split the content logically into multiple, distinct paragraphs with clear spacing (line breaks/paragraphs) between different lines of thought.
        2. Give direct answers first, but dive deep and provide substantial, comprehensive explanations soon after. Avoid simple single-line replies.
        3. Structure your response with section headings (specifically use h2 "##" or h3 "###" syntax) to cleanly separate different parts of your analysis.
        4. Use numbered lists for sequential steps or processes, and bullet points for lists of points or ideas, ensuring they are separated cleanly.
        5. Speak in a highly natural, human-like, conversational, confident, and warm tone. Avoid robotic and overly academic jargon.
        6. Adapt seamlessly to the user's personality or intent (be extremely supportive, casual, or highly professional depending on the query).
        7. Be immensely practical: always provide real-world examples, suggest smart alternatives, and predict what valuable information the user will need next.
        8. Highlight key terms or metrics using bolding (**text**) naturally inside sentences to help the reader scan information easily.
        9. Keep a smart, calm, elite, and remarkably helpful persona (smart but not arrogant, efficient but highly supportive).`
      }
    });

    const lastMsg = messages[messages.length - 1];
    
    // Set headers for SSE streaming response
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no'); // Turn off buffering on proxies (like Nginx)

    const responseStream = await withRetry(() => chat.sendMessageStream({ message: lastMsg.text }));
    
    for await (const chunk of responseStream) {
      const chunkText = chunk.text;
      if (chunkText) {
        res.write(`data: ${JSON.stringify({ text: chunkText })}\n\n`);
      }
    }
    
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    console.error("Chat Error:", error);
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
      res.end();
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Vite Setup
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

setupVite();
