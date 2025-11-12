
import React from 'react';

export function Header() {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
        AI Recipe Generator
      </h1>
      <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
        Turn your pantry items into a masterpiece. Just list your ingredients and let our AI chef do the rest!
      </p>
    </header>
  );
}
