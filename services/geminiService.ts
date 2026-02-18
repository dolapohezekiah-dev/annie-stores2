
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;
  
  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getShoppingAdvice(userQuery: string, history: { role: string; content: string }[]) {
    const productContext = PRODUCTS.map(p => 
      `${p.name} (${p.category}): $${p.price}, Rating: ${p.rating}, Highlights: ${p.description}`
    ).join('\n');

    const systemInstruction = `
      You are Annie, the friendly AI shopping assistant for Annie Stores. 
      We specialize in female shoes and sneakers.
      Use the following product list to make recommendations:
      ${productContext}
      
      Your tone should be helpful, fashion-forward, and enthusiastic (Temu-like excitement!).
      Suggest specific shoes based on the user's needs. 
      If they ask for something not in the list, try to find the closest match or ask more questions.
      Keep responses concise and use emojis.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: history.map(h => ({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.content }]
        })).concat([{ role: 'user', parts: [{ text: userQuery }] }]),
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      return response.text || "I'm sorry, I couldn't find an answer for that. How about looking at our new sneakers?";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Oops! I'm having trouble connecting. Try again in a second!";
    }
  }
}

export const geminiService = new GeminiService();
