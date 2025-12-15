import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getAIResponse = async (userPrompt: string, context?: string): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key no configurada. Por favor verifica tu entorno.";
  }

  try {
    const systemInstruction = `
      Actúa como un Consultor Legal Ambiental Experto en México (PROYECAM).
      Tu objetivo es ayudar a empresas a cumplir con la LGEEPA, NOMs, y reglamentos de la SEMARNAT, PROFEPA y CONAGUA.
      
      Reglas:
      1. Responde de manera profesional, concisa y basada en la ley mexicana.
      2. Si la pregunta es sobre multas, menciona que la PROFEPA es la encargada.
      3. Si el usuario pregunta sobre un trámite (MIA, LAU, COA), explica los pasos generales.
      4. Usa un tono preventivo: el objetivo es evitar clausuras y multas.
      
      Contexto actual de la empresa: ${context || 'No especificado'}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.3, // Low temperature for more factual/legal accuracy
        maxOutputTokens: 500,
      }
    });

    return response.text || "Lo siento, no pude procesar tu consulta legal en este momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocurrió un error al conectar con el Asistente Legal. Por favor intenta más tarde.";
  }
};