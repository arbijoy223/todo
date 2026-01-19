
import { GoogleGenAI } from "@google/genai";

// Fix: Initializing GoogleGenAI using the mandatory named parameter and direct process.env.API_KEY reference
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDailyInspiration = async (userName: string): Promise<string> => {
  // Fix: Removed manual environment check; assuming API_KEY is pre-configured and valid per guidelines
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, powerful, and modern motivational quote for a person named ${userName} who is focusing on daily productivity. Keep it under 15 words.`,
    });
    // Fix: Accessing response.text as a property (not a method) as per the latest SDK requirements
    return response.text || "Believe in yourself and all that you are.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Stay focused, stay humble, stay hungry.";
  }
};
