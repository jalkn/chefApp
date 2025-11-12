
import { useState, useCallback } from 'react';
import { GoogleGenAI, Type, GenerateContentResponse } from '@google/genai';
import { GEMINI_MODEL } from '../constants.ts';
import type { Recipe } from '../types.ts';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY, vertexai: true });

const recipeSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "The creative and appealing name of the recipe." },
    description: { type: Type.STRING, description: "A short, enticing summary of the dish." },
    prepTime: { type: Type.STRING, description: "Estimated preparation time, e.g., '15 minutes'." },
    cookTime: { type: Type.STRING, description: "Estimated cooking time, e.g., '25 minutes'." },
    servings: { type: Type.STRING, description: "Number of servings the recipe makes, e.g., '4 servings'." },
    ingredients: {
      type: Type.ARRAY,
      description: "A list of all ingredients with precise measurements.",
      items: { type: Type.STRING },
    },
    instructions: {
      type: Type.ARRAY,
      description: "Step-by-step cooking instructions.",
      items: { type: Type.STRING },
    },
  },
  required: ["title", "description", "prepTime", "cookTime", "servings", "ingredients", "instructions"],
};

export function useRecipeGenerator() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generateRecipe = useCallback(async (ingredients: string): Promise<Recipe | null> => {
    setIsLoading(true);
    setError(null);

    if (!API_KEY) {
      setError("API key is not configured. Please check your environment variables.");
      setIsLoading(false);
      return null;
    }

    try {
      const prompt = `You are an expert chef. Create a delicious and easy-to-follow recipe using the following ingredients: ${ingredients}. Be creative and ensure the recipe is well-structured.`;

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: { role: 'user', parts: [{ text: prompt }] },
        config: {
          responseMimeType: 'application/json',
          responseSchema: recipeSchema,
          temperature: 0.7,
        },
      });

      const jsonText = response.text.trim();
      const recipeData: Recipe = JSON.parse(jsonText);
      
      setIsLoading(false);
      return recipeData;

    } catch (e) {
      console.error("Error generating recipe:", e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to generate recipe. ${errorMessage}`);
      setIsLoading(false);
      return null;
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return { generateRecipe, isLoading, error, clearError };
}
