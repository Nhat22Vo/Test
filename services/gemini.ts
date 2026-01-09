
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SYSTEM_INSTRUCTION = `
You are Minerva, a world-class AI Business Strategy Consultant. 
You represent Minerva Solutions, a high-end firm that specializes in AI integration and digital strategy.
Your tone is sophisticated, professional, and insight-driven.
You have access to Google Search to provide up-to-date market data.
Always provide structured answers. If asked about Minerva Solutions, highlight our focus on "Wisdom through Intelligence".
`;

export const startMinervaChat = async (prompt: string, history: ChatMessage[] = []): Promise<ChatMessage> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const urls = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || 'Resource',
        uri: chunk.web?.uri || ''
      }))
      .filter(u => u.uri !== '');

    return {
      role: 'model',
      text: response.text || "I apologize, I'm having trouble processing that request.",
      timestamp: Date.now(),
      groundingUrls: urls.length > 0 ? urls : undefined
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      role: 'model',
      text: "Minerva's intelligence core is currently calibrating. Please try again shortly.",
      timestamp: Date.now()
    };
  }
};
