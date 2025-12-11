import { GoogleGenAI, Type } from "@google/genai";
import { WarriorPersona } from "../types";

// Helper to get the API key safely
const getApiKey = (): string | undefined => {
  return process.env.API_KEY;
};

export const generateWarriorPersona = async (userName: string): Promise<WarriorPersona> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    The user's name is "${userName}".
    We are at a K-Pop themed birthday party for "Dulce Bombón". The theme is "Magical Girls/Boys fighting Demons of Chaos with Music and Glitter".
    Generate a "Warrior Persona" for this user to join Dulce Bombón's squad.
    
    Return JSON with:
    - warriorName: A cool, K-Pop idol style stage name (e.g. "Viper", "Starfire", "Chibi Moon").
    - role: Their role in the group (e.g. "Main Dancer of Light", "Visual of Destruction", "Rapper of Truth").
    - power: A magical ability related to music, glitter, or neon lights.
    - quote: A short, fierce battle cry.
    - element: One of [Fire, Ice, Light, Shadow, Glitter].
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            warriorName: { type: Type.STRING },
            role: { type: Type.STRING },
            power: { type: Type.STRING },
            quote: { type: Type.STRING },
            element: { type: Type.STRING },
          },
          required: ["warriorName", "role", "power", "quote", "element"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as WarriorPersona;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if API fails or key is missing
    return {
      warriorName: `${userName} The Star`,
      role: "Backup Dancer of Destiny",
      power: "Infinite Glitter Explosion",
      quote: "Let's shine forever!",
      element: "Glitter"
    };
  }
};