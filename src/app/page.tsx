'use client';

import { useEffect, useState } from 'react';
import { Recipe } from '../types';
import { api } from '../api';

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const data = await api.getRecipes();
        setRecipes(data);
      } catch (error) {
        console.error('Failed to fetch recipes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading recipes...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Food Recipes
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <div key={recipe._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {recipe.coverImage && (
                <img
                  src={`http://localhost:5000/${recipe.coverImage}`}
                  alt={recipe.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{recipe.title}</h2>
                <p className="text-gray-600 mb-2">
                  Time: {recipe.time || 'Not specified'}
                </p>
                <p className="text-gray-700 text-sm line-clamp-3">
                  {recipe.instructions}
                </p>
              </div>
            </div>
          ))}
        </div>
        {recipes.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            No recipes found. Add some recipes!
          </div>
        )}
      </div>
    </div>
  );
}
