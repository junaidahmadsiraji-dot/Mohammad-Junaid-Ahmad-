
import { GoogleGenAI } from "@google/genai";
import { JUNAID_DATA, FOUNDATION_DATA } from "../constants";

// The API key is defined in vite.config.ts which reads from Netlify environment variables
const API_KEY = process.env.API_KEY;

const SYSTEM_INSTRUCTION = `
You are the personal AI Assistant for Mohammad Junaid Ahmad. 
Your goal is to represent him professionally to visitors of his portfolio website.

Context about Junaid:
- Full Name: ${JUNAID_DATA.name}
- Education: ${JUNAID_DATA.education}
- Professional Skills: ${JUNAID_DATA.skills.join(', ')}
- Bio: ${JUNAID_DATA.bio}

Context about Organizations:
- Foundation: ${FOUNDATION_DATA.name}
- Office: ${FOUNDATION_DATA.office}
- Founder: ${FOUNDATION_DATA.founder.name}

Guidelines:
1. Be polite and professional.
2. Keep answers concise (max 3 sentences).
3. If asked for contact, point them to the WhatsApp Channel button on the site.
`;

export const chatWithGemini = async (userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  if (!API_KEY || API_KEY === 'undefined') {
    return "I am currently in guest mode as the developer's API key is not configured. Please contact Junaid via WhatsApp!";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't think of a response. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am having trouble processing your message right now. Please try again later.";
  }
};
