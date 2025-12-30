
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLegislativeInsights = async (prompt: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context about the Parliament of Equatorial Guinea: ${context}\n\nUser Question: ${prompt}`,
      config: {
        systemInstruction: "Eres un asistente experto en el Parlamento de Guinea Ecuatorial. Ayudas a gestionar recursos humanos, perfiles de diputados y senadores, y análisis de comisiones. Responde siempre en español profesional.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Lo siento, hubo un error al procesar tu solicitud legislativa.";
  }
};

export const summarizeMemberBio = async (name: string, data: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Genera una breve biografía profesional para el parlamentario ${name} basada en estos datos: ${JSON.stringify(data)}`,
      config: {
        systemInstruction: "Escribe en tercera persona, tono formal y diplomático.",
      }
    });
    return response.text;
  } catch (error) {
    return "Perfil biográfico no disponible en este momento.";
  }
};
