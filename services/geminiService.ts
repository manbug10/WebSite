
import { GoogleGenAI, Type } from "@google/genai";
import type { Product, GeminiResponse } from '../types';
import { PRODUCTS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    responseText: {
      type: Type.STRING,
      description: "A friendly, conversational response to the user's query. This should acknowledge their request and present the recommendations.",
    },
    recommendations: {
      type: Type.ARRAY,
      description: "An array of product IDs that are the best match for the user's request. The IDs must come from the provided product list. If no products are a good match, return an empty array.",
      items: {
        type: Type.NUMBER,
      },
    },
  },
  required: ["responseText", "recommendations"],
};

export const getAiRecommendations = async (
  userQuery: string,
): Promise<GeminiResponse> => {
  const model = "gemini-2.5-flash";
  
  const productCatalog = JSON.stringify(PRODUCTS.map(p => ({
    id: p.id,
    name: p.name,
    description: p.description,
    category: p.category,
    price: p.price
  })));

  const systemInstruction = `You are a world-class AI personal shopper for a modern e-commerce store. Your goal is to help users find the perfect products from our catalog.

Here is the current product catalog in JSON format:
${productCatalog}

Analyze the user's request and identify the most suitable products from the catalog.

Your response MUST be a valid JSON object that adheres to the following schema. Do not include any markdown formatting like \`\`\`json.
- 'responseText': A friendly, conversational reply to the user.
- 'recommendations': An array of product IDs from the catalog that match the user's request. Return an empty array if no products match.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: userQuery,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const responseText = response.text.trim();
    const parsedResponse: GeminiResponse = JSON.parse(responseText);

    // Validate that recommended IDs actually exist in our product list
    const validRecommendations = parsedResponse.recommendations.filter(id => 
      PRODUCTS.some(p => p.id === id)
    );

    return {
      responseText: parsedResponse.responseText,
      recommendations: validRecommendations,
    };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return {
      responseText: "I'm sorry, but I'm having a little trouble thinking right now. Please try again in a moment.",
      recommendations: [],
    };
  }
};
