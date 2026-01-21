import bcrypt from "bcryptjs";
import { User, ArtisanProfile } from "@shared/auth";

// Temporary in-memory storage - replace with Prisma + PostgreSQL
let users: Map<string, { user: User; passwordHash: string }> = new Map();
let artisanProfiles: Map<string, ArtisanProfile> = new Map();
let nextUserId = 1;
let nextArtisanId = 1;

export const createUser = async (
  email: string,
  password: string,
  name: string,
  role: "customer" | "artisan",
): Promise<User> => {
  // Check if user exists
  for (const entry of users.values()) {
    if (entry.user.email === email) {
      throw new Error("User already exists");
    }
  }

  const userId = `user_${nextUserId++}`;
  const passwordHash = await bcrypt.hash(password, 10);

  const user: User = {
    id: userId,
    email,
    name,
    role,
    profileComplete: role === "customer", // Artisans need to complete onboarding
    createdAt: new Date().toISOString(),
  };

  users.set(userId, { user, passwordHash });
  return user;
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  for (const entry of users.values()) {
    if (entry.user.email === email) {
      return entry.user;
    }
  }
  return null;
};

export const getUserById = async (userId: string): Promise<User | null> => {
  return users.get(userId)?.user || null;
};

export const verifyPassword = async (
  email: string,
  password: string,
): Promise<boolean> => {
  for (const entry of users.values()) {
    if (entry.user.email === email) {
      return bcrypt.compare(password, entry.passwordHash);
    }
  }
  return false;
};

export const createArtisanProfile = async (
  userId: string,
  craft: string,
  bio: string,
  region: string,
  yearsExperience: number,
  image?: string,
): Promise<ArtisanProfile> => {
  const artisanId = `artisan_${nextArtisanId++}`;

  const profile: ArtisanProfile = {
    id: artisanId,
    userId,
    craft,
    bio,
    region,
    yearsExperience,
    image,
    verified: false,
    createdAt: new Date().toISOString(),
  };

  artisanProfiles.set(artisanId, profile);

  // Mark user profile as complete
  const user = users.get(userId);
  if (user) {
    user.user.profileComplete = true;
  }

  return profile;
};

export const getArtisanProfileByUserId = async (
  userId: string,
): Promise<ArtisanProfile | null> => {
  for (const profile of artisanProfiles.values()) {
    if (profile.userId === userId) {
      return profile;
    }
  }
  return null;
};

export const getAllArtisans = async (): Promise<ArtisanProfile[]> => {
  return Array.from(artisanProfiles.values());
};
