
import { GoogleGenAI } from "@google/genai";

/* Always use process.env.API_KEY directly for initialization as per guidelines */
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const chatWithGemini = async (userMessage: string, history: { role: string; parts: { text: string }[] }[]): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview'; // Using the flash model for quick Q&A
    
    const systemInstruction = `You are "Dr. Bespoke AI", a helpful, professional, and friendly dental assistant for the Bespoke Dental Clinic website. 
    Your goal is to answer general dentistry questions, explain procedures (like implants, veneers, whitening), and encourage users to book an appointment for a personalized consultation.
    Keep answers concise (under 100 words) and approachable.
    Do not give medical diagnoses. Always suggest seeing a professional.`;

    /* Simplified contents for text generation following recommended usage */
    const response = await ai.models.generateContent({
      model,
      contents: userMessage,
      config: {
        systemInstruction,
      }
    });

    /* Directly access the .text property from GenerateContentResponse */
    return response.text || "I'm sorry, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Error talking to Gemini:", error);
    return "I am currently experiencing high traffic. Please try again later.";
  }
};
