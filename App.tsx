
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header.tsx';
import { IngredientInput } from './components/IngredientInput.tsx';
import { RecipeCard } from './components/RecipeCard.tsx';
import { LoadingSpinner } from './components/LoadingSpinner.tsx';
import { ErrorDisplay } from './components/ErrorDisplay.tsx';
import { WelcomeMessage } from './components/WelcomeMessage.tsx';
import { useRecipeGenerator } from './hooks/useRecipeGenerator.ts';
import type { Recipe } from './types.ts';

export default function App() {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const { generateRecipe, isLoading, error, clearError } = useRecipeGenerator();

  const handleGenerateRecipe = useCallback(async (ingredients: string) => {
    clearError();
    setRecipe(null);
    const newRecipe = await generateRecipe(ingredients);
    if (newRecipe) {
      setRecipe(newRecipe);
    }
  }, [generateRecipe, clearError]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <Header />
        <main className="mt-8">
          <IngredientInput onGenerate={handleGenerateRecipe} isLoading={isLoading} />
          <div className="mt-8">
            {isLoading && <LoadingSpinner />}
            {error && <ErrorDisplay message={error} />}
            {recipe && !isLoading && <RecipeCard recipe={recipe} />}
            {!recipe && !isLoading && !error && <WelcomeMessage />}
          </div>
        </main>
      </div>
    </div>
  );
}
