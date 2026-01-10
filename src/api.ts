import { Recipe, AuthResponse } from './types';

const API_BASE_URL = process.env.API_URL;
console.log(process.env.API_URL,"-----------------");
export const api = {
  getRecipes: async (): Promise<Recipe[]> => {
    const res = await fetch(`${API_BASE_URL}/recipe`);
    if (!res.ok) throw new Error('Failed to fetch recipes');
    return res.json();
  },

  getRecipe: async (id: string): Promise<Recipe> => {
    const res = await fetch(`${API_BASE_URL}/recipe/${id}`);
    if (!res.ok) throw new Error('Failed to fetch recipe');
    return res.json();
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const res = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('Login failed');
    return res.json();
  },

  signup: async (email: string, password: string): Promise<AuthResponse> => {
    const res = await fetch(`${API_BASE_URL}/signUp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('Signup failed');
    return res.json();
  },

  addRecipe: async (formData: FormData, token: string): Promise<Recipe> => {
    const res = await fetch(`${API_BASE_URL}/recipe`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });
    if (!res.ok) throw new Error('Failed to add recipe');
    return res.json();
  },
};