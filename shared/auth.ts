export type UserRole = "customer" | "artisan" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  profileComplete: boolean;
  createdAt: string;
}

export interface ArtisanProfile {
  id: string;
  userId: string;
  craft: string;
  bio: string;
  region: string;
  yearsExperience: number;
  image?: string;
  verified: boolean;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  role: "customer" | "artisan" | "admin";
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ArtisanOnboardingPayload {
  craft: string;
  bio: string;
  region: string;
  yearsExperience: number;
  image?: string;
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}
