import { RequestHandler } from "express";
import {
  SignupPayload,
  LoginPayload,
  ArtisanOnboardingPayload,
} from "@shared/auth";
import {
  createUser,
  getUserByEmail,
  getUserById,
  verifyPassword,
  createArtisanProfile,
  getArtisanProfileByUserId,
  getAllArtisans as getAllArtisansFromStore,
} from "../utils/userStore";
import {
  generateToken,
  authMiddleware,
  roleBasedAccess,
} from "../middleware/auth";

export const signup: RequestHandler = async (req, res) => {
  try {
    const { email, password, name, role } = req.body as SignupPayload;

    if (!email || !password || !name || !role) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters" });
    }

    const user = await createUser(email, password, name, role);
    const token = generateToken(user.id, user.email, user.role);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(201).json({ user, token });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Signup failed";
    return res.status(400).json({ error: message });
  }
};

export const login: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body as LoginPayload;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const user = await getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const isPasswordValid = await verifyPassword(email, password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = generateToken(user.id, user.email, user.role);

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({ user, token });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    return res.status(500).json({ error: message });
  }
};

export const logout: RequestHandler = (req, res) => {
  res.clearCookie("token");
  return res.json({ message: "Logged out successfully" });
};

export const verify: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const user = await getUserById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ error: "Verification failed" });
  }
};

export const artisanOnboarding: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res.status(403).json({ error: "Only artisans can onboard" });
    }

    const { craft, bio, region, yearsExperience, image } =
      req.body as ArtisanOnboardingPayload;

    if (!craft || !bio || !region || yearsExperience === undefined) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const profile = await createArtisanProfile(
      req.user.userId,
      craft,
      bio,
      region,
      yearsExperience,
      image,
    );

    return res.status(201).json({ profile });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Onboarding failed";
    return res.status(500).json({ error: message });
  }
};

export const getArtisanProfile: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const profile = await getArtisanProfileByUserId(req.user.userId);
    if (!profile) {
      return res.status(404).json({ error: "Artisan profile not found" });
    }

    return res.json({ profile });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch profile" });
  }
};

export const getAllArtisans: RequestHandler = async (req, res) => {
  try {
    const artisans = await getAllArtisansFromStore();
    return res.json({ artisans });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch artisans" });
  }
};
