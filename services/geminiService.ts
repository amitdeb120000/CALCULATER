import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AIResponse } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize Gemini
// Note: In a real production app, you might handle the missing API key more gracefully in the UI.
const ai = new GoogleGenAI({ apiKey });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    result: {
      type: Type.STRING,
      description: "The numerical answer or result of the calculation. If it's a number, return as string.",
    },
    explanation: {
      type: Type.STRING,
      description: "A brief, step-by-step explanation of how the result was derived. Keep it concise (max 2 sentences).",
    },
  },
  required: ["result", "explanation"],
};

export const solveMathProblem = async (prompt: string): Promise<AIResponse> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an advanced mathematical assistant. Your goal is to solve the user's math problem accurately. Handle arithmetic, algebra, unit conversions, and word problems. Always return the result in a JSON format.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    const jsonResponse = JSON.parse(text) as AIResponse;
    return jsonResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to process with AI.");
  }
};
