import { GoogleGenAI, Type, Schema } from "@google/genai";
import { MODEL_NAME_ANALYSIS, MODEL_NAME_CHAT, THINKING_BUDGET } from '../constants';
import { DashboardData } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing via process.env.API_KEY");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeReviewsWithGemini = async (rawText: string): Promise<DashboardData> => {
  const client = getClient();
  
  const prompt = `
    You are an expert Data Analyst specializing in Customer Experience (CX).
    Analyze the following raw text containing customer reviews.
    
    The raw text may or may not contain explicit dates. If dates are present, parse them (YYYY-MM-DD). If not, assign a sequential or estimated date based on context, or leave null.
    
    Your task is to produce a structured JSON report containing:
    1. A list of processed reviews with a sentiment score (-1.0 for very negative to 1.0 for very positive).
    2. A word/phrase frequency list for a word cloud, categorizing each as generally positive, negative, or neutral in this context.
    3. An executive summary of the overall sentiment.
    4. Top 3 specific actionable areas for improvement.

    Here are the reviews:
    """
    ${rawText}
    """
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      summary: { type: Type.STRING, description: "A comprehensive executive summary of the reviews." },
      actionableItems: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of exactly 3 actionable areas for improvement."
      },
      reviews: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.INTEGER },
            textSnippet: { type: Type.STRING, description: "A short excerpt (max 10 words) of the review." },
            sentimentScore: { type: Type.NUMBER, description: "Float between -1.0 (negative) and 1.0 (positive)." },
            date: { type: Type.STRING, description: "YYYY-MM-DD format if detected, otherwise empty string.", nullable: true }
          }
        }
      },
      wordCloud: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            value: { type: Type.INTEGER, description: "Frequency count." },
            sentiment: { type: Type.STRING, enum: ['positive', 'negative', 'neutral'] }
          }
        }
      }
    },
    required: ["summary", "actionableItems", "reviews", "wordCloud"]
  };

  const response = await client.models.generateContent({
    model: MODEL_NAME_ANALYSIS,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
      // Using thinking budget for complex analysis of unstructured text
      thinkingConfig: { thinkingBudget: THINKING_BUDGET }
    }
  });

  const jsonText = response.text;
  if (!jsonText) {
    throw new Error("No response from AI");
  }

  try {
    return JSON.parse(jsonText) as DashboardData;
  } catch (e) {
    console.error("Failed to parse JSON", e);
    throw new Error("AI response was not valid JSON");
  }
};

export const sendChatMessage = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  const client = getClient();
  // Using gemini-3-pro-preview for high quality chat interactions
  const chat = client.chats.create({
    model: MODEL_NAME_CHAT,
    history: history,
    config: {
        systemInstruction: "You are a helpful assistant within a Customer Sentiment Dashboard app. You help users understand the data, charts, and analysis provided by the dashboard. Be concise and professional."
    }
  });

  const result = await chat.sendMessage({ message });
  return result.text;
};
