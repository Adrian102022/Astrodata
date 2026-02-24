import { GoogleGenAI, ThinkingLevel, Modality } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.meta.env.GEMINI_API_KEY });

export const searchAstronomicalObject = async (query: string, isExpert: boolean) => {
  const ai = getAI();
  const prompt = isExpert
    ? `Proporciona un análisis científico detallado y altamente técnico del objeto astronómico: "${query}". Incluye parámetros orbitales precisos, composición química, historia observacional (ej. datos de SkyServer, NASA) e investigaciones actuales. No utilices LaTeX ni formato matemático complejo para las ecuaciones; preséntalas de forma clara y comprensible usando texto normal sin símbolos matemáticos avanzados. Formatea la respuesta en Markdown. Al final de tu respuesta, incluye un bloque de código CSV con los datos numéricos y parámetros más importantes del objeto para que pueda ser descargado.`
    : `Explica el objeto astronómico "${query}" de una manera simple, divertida y fácil de entender para un principiante. No utilices emojis en tu respuesta. Incluye datos básicos, cómo se ve y por qué es interesante. Además, incluye al principio de tu respuesta una imagen representativa del objeto usando formato Markdown (ej. ![Nombre](URL_de_la_imagen)), preferiblemente de una fuente pública o de la NASA. Formatea la respuesta en Markdown.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  return {
    text: response.text,
    grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks,
  };
};

export const analyzeImage = async (base64Data: string, mimeType: string, prompt: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Data, mimeType } },
        { text: prompt || "Analiza esta imagen astronómica en detalle. Identifica cualquier objeto visible, fenómenos o artefactos." },
      ],
    },
  });
  return response.text;
};

export const generateAstroImage = async (prompt: string, imageSize: string, aspectRatio: string) => {
  const ai = getAI();
  // Ensure we create a new instance right before calling as per guidelines for paid models
  const freshAi = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const response = await freshAi.models.generateContent({
    model: "gemini-3-pro-image-preview",
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio as any,
        imageSize: imageSize as any,
      },
      tools: [{ googleSearch: {} }],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};

export const enhanceAstrophotography = async (base64Data: string, mimeType: string) => {
  const ai = getAI();
  const prompt = "Por favor, aumenta la resolución de esta astrofotografía a 4K y mejora la calidad general de la imagen. Siéntete libre de optimizar la nitidez, los detalles y las texturas para que coincidan con la resolución 4K, manteniendo la esencia de la composición original. Ajusta los colores, el contraste y cualquier elemento necesario para asegurar que la imagen final se vea nítida y de alta calidad en 4K.";
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [
        { inlineData: { data: base64Data, mimeType } },
        { text: prompt },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};

export const findObservatories = async (lat: number, lng: number) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Encuentra observatorios astronómicos profesionales o públicos, planetarios o parques de cielo oscuro cerca de mi ubicación. Responde en español.",
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: { latitude: lat, longitude: lng }
        }
      }
    },
  });

  return {
    text: response.text,
    grounding: response.candidates?.[0]?.groundingMetadata?.groundingChunks,
  };
};

export const complexAnalysis = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: query,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
    }
  });
  return response.text;
};
