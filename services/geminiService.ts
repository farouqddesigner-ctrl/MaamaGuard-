import { GoogleGenAI, Chat, Part } from "@google/genai";
import { getSystemInstruction } from "../constants";
import { Message, Sender, Language, AccessibilityMode } from "../types";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

const getGenAI = () => {
  if (!genAI) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables");
      throw new Error("API Key not found");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

export const initializeChat = async (language: Language = 'en', mode: AccessibilityMode = AccessibilityMode.NORMAL) => {
  try {
    const ai = getGenAI();
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash', 
      config: {
        systemInstruction: getSystemInstruction(language, mode),
        temperature: 0.5, 
        maxOutputTokens: 600,
      },
    });
    return true;
  } catch (error) {
    console.error("Failed to initialize chat:", error);
    return false;
  }
};

export const sendMessageToMaamaGuard = async (
  text: string,
  attachment?: { mimeType: string; data: string }
): Promise<string> => {
  if (!chatSession) {
    // Fallback if not initialized (though UI should handle this)
    await initializeChat('en', AccessibilityMode.NORMAL);
  }

  if (!chatSession) {
    throw new Error("Chat session could not be initialized");
  }

  try {
    let messagePayload: string | Part[] = text;

    if (attachment) {
      messagePayload = [
        { text: text || "Analyze this image in the context of maternal health." },
        {
          inlineData: {
            mimeType: attachment.mimeType,
            data: attachment.data,
          },
        },
      ];
    }

    const result = await chatSession.sendMessage({
      message: messagePayload,
    });

    return result.text || "I'm having trouble understanding. Could you please repeat that?";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw new Error("Network issue or safety block. Please try again.");
  }
};