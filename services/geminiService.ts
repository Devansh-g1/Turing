import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Helper to check for API key
const hasKey = () => !!process.env.API_KEY;

export const generateProblemPart = async (
  prompt: string, 
  context: string,
  modelName: string = 'gemini-2.5-flash'
): Promise<string> => {
  if (!hasKey()) {
    return "Error: API_KEY not found in environment variables.";
  }

  try {
    const fullPrompt = `
      You are an expert Competitive Programming Problem Setter for Codeforces Div1/Div2.
      
      Context of current files:
      ${context}

      Request:
      ${prompt}

      Provide only the requested content. If code, provide efficient C++. If text, use Markdown.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: fullPrompt,
    });

    return response.text || "// No response generated";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Error generating content: ${error instanceof Error ? error.message : "Unknown error"}`;
  }
};

export const chatWithAI = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  if (!hasKey()) {
    return "Error: API_KEY not found.";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: history,
      config: {
        systemInstruction: "You are a helpful assistant for a Competitive Programmer creating a new problem. You are technical, precise, and knowledgeable about algorithms (graphs, DP, greedy, etc.)."
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Sorry, I encountered an error processing your request.";
  }
};