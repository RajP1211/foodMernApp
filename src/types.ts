export interface Recipe {
  _id: string;
  title: string;
  ingredients: string[];
  instructions: string;
  time?: string;
  coverImage?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  email: string;
  password?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}