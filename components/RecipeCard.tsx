
import React from 'react';
import type { Recipe } from '../types.ts';

interface RecipeCardProps {
  recipe: Recipe;
}

const InfoPill = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
  <div className="flex items-center space-x-2 bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
    {icon}
    <span>{text}</span>
  </div>
);

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden animate-fade-in">
      <div className="p-6 sm:p-8">
        <h2 className="text-3xl font-bold text-gray-900">{recipe.title}</h2>
        <p className="mt-2 text-gray-600">{recipe.description}</p>
        
        <div className="mt-6 flex flex-wrap gap-4">
          <InfoPill icon={<ClockIcon />} text={`Prep: ${recipe.prepTime}`} />
          <InfoPill icon={<FireIcon />} text={`Cook: ${recipe.cookTime}`} />
          <InfoPill icon={<UsersIcon />} text={`${recipe.servings}`} />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">Ingredients</h3>
            <ul className="mt-4 space-y-2 list-disc list-inside text-gray-700">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-xl font-semibold text-gray-800 border-b-2 border-indigo-500 pb-2">Instructions</h3>
            <ol className="mt-4 space-y-4 text-gray-700">
              {recipe.instructions.map((instruction, index) => (
                <li key={index} className="flex">
                  <span className="flex-shrink-0 mr-3 h-6 w-6 flex items-center justify-center bg-indigo-500 text-white rounded-full font-bold text-sm">{index + 1}</span>
                  <span>{instruction}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

// SVG Icons
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const FireIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A15.957 15.957 0 0121.486 10.5 8 8 0 0117.657 18.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A5 5 0 0012.014 10.5c-1.605 0-3.076.655-4.144 1.723A5 5 0 009.879 16.121z" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

// Add a simple fade-in animation
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
  }
`;
document.head.appendChild(style);
