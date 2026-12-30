
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Using a mock response.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const analyzeContent = async (content: string, prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return new Promise(resolve => setTimeout(() => resolve("This is a mock response because the API key is not configured. The AI analysis would normally appear here, summarizing or answering questions about the provided web content."), 1500));
  }
  
  try {
    const fullPrompt = `Based on the following scraped markdown content from a website, please answer the user's question. Be concise and helpful.

--- WEBSITE CONTENT START ---
${content}
--- WEBSITE CONTENT END ---

User's Question: "${prompt}"
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred while analyzing the content: ${error.message}`;
    }
    return "An unknown error occurred while analyzing the content.";
  }
};
