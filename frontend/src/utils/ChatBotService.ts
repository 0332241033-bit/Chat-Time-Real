import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Initialize Gemini
const genAI = new GoogleGenerativeAI(API_KEY);

export const ChatBotService = {
    sendMessage: async (message: string): Promise<string> => {
        try {
            if (!API_KEY) {
                return "⚠️ Error: Falta la API Key de Gemini en el archivo .env";
            }

            const model = genAI.getGenerativeModel({ model: "gemini-pro" });
            const prompt = `Eres un asistente de chat divertido, útil y amigable en una aplicación de mensajería moderna. 
            Responde de forma concisa (máximo 2-3 frases) y con emojis. 
            El usuario dice: "${message}"`;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();

        } catch (error) {
            console.error("Error calling Gemini API:", error);
            return "😵 Ups, mi cerebro de IA se ha mareado. Inténtalo de nuevo.";
        }
    }
};
