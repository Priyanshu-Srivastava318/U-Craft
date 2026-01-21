import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { JWTPayload } from "@shared/auth";

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-prod";

export const verifyToken = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    return null;
  }
};

export const generateToken = (
  userId: string,
  email: string,
  role: string,
): string => {
  return jwt.sign({ userId, email, role }, JWT_SECRET, { expiresIn: "7d" });
};

export const authMiddleware: RequestHandler = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ error: "Unauthorized - no token" });
  }

  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ error: "Unauthorized - invalid token" });
  }

  req.user = payload;
  next();
};

export const roleBasedAccess = (allowedRoles: string[]): RequestHandler => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ error: "Forbidden - insufficient permissions" });
    }
    next();
  };
};
