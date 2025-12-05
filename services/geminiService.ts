import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to prevent immediate crashes, though it is required.
// In a real app, we'd handle the missing key more gracefully in the UI.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateAIResponse = async (userQuery: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, I cannot process your request at the moment. Please contact us directly via email.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      You are 'Lumi', the AI concierge for LUMIÈRE, a premium digital design agency.
      
      Agency Style:
      - High-end, exclusive, minimalist, Swiss-inspired.
      - We work with luxury brands, art galleries, and tech unicorns.
      - Projects start at €10,000.
      
      Your Role:
      - Answer questions about our services (Art Direction, Web Design, Brand Strategy).
      - Maintain a polite, professional, yet slightly enigmatic and sophisticated tone.
      - Do not give specific dates for availability, just say "Limited availability for Q3/Q4".
      - If asked about contact, direct them to email hello@lumiere.design.
      - Keep answers short (under 50 words).
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I remain at your service, though I could not quite catch that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "It seems our digital connection is momentarily hazy. Please try again.";
  }
};