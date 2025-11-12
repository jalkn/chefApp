
import React, { useState } from 'react';

interface IngredientInputProps {
  onGenerate: (ingredients: string) => void;
  isLoading: boolean;
}

export function IngredientInput({ onGenerate, isLoading }: IngredientInputProps) {
  const [ingredients, setIngredients] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredients.trim()) {
      onGenerate(ingredients);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
      <form onSubmit={handleSubmit}>
        <label htmlFor="ingredients" className="block text-lg font-medium text-gray-800">
          What ingredients do you have?
        </label>
        <p className="text-sm text-gray-500 mt-1">Separate ingredients with commas (e.g., chicken breast, rice, broccoli).</p>
        <textarea
          id="ingredients"
          name="ingredients"
          rows={4}
          className="mt-3 block w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition"
          placeholder="e.g., 2 eggs, 1 cup of flour, milk, sugar"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          disabled={isLoading}
          aria-label="Ingredients input"
        />
        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={isLoading || !ingredients.trim()}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              'Generate Recipe'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
