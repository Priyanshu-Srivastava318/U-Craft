import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { handleDemo } from "./routes/demo";
import {
  signup,
  login,
  logout,
  verify,
  artisanOnboarding,
  getArtisanProfile,
  getAllArtisans,
} from "./routes/auth";
import {
  listProducts,
  getProduct,
  createNewProduct,
  getMyProducts,
  editProduct,
  removeProduct,
  togglePauseProduct,
} from "./routes/products";
import {
  viewCart,
  addProductToCart,
  deleteFromCart,
  updateCart,
  checkout,
  getOrders,
  getArtistOrdersHandler,
  updateOrderStatusHandler,
} from "./routes/orders";
import {
  listExhibitions,
  getExhibition,
  createNewExhibition,
  getMyExhibitions,
  editExhibition,
  removeExhibition,
  bookExhibition,
} from "./routes/exhibitions";
import { authMiddleware, roleBasedAccess } from "./middleware/auth";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Auth routes (public)
  app.post("/api/auth/signup", signup);
  app.post("/api/auth/login", login);
  app.post("/api/auth/logout", logout);

  // Protected routes - require authentication
  app.get("/api/auth/verify", authMiddleware, verify);

  // Artisan-specific routes
  app.post(
    "/api/auth/artisan/onboarding",
    authMiddleware,
    roleBasedAccess(["artisan"]),
    artisanOnboarding,
  );
  app.get(
    "/api/auth/artisan/profile",
    authMiddleware,
    roleBasedAccess(["artisan"]),
    getArtisanProfile,
  );

  // Public artisan routes
  app.get("/api/artisans", getAllArtisans);

  // Product routes (public read, artisan-only write)
  app.get("/api/products", listProducts);
  app.get("/api/products/:id", getProduct);
  app.post("/api/products", authMiddleware, createNewProduct);
  app.get(
    "/api/artisan/products",
    authMiddleware,
    roleBasedAccess(["artisan"]),
    getMyProducts,
  );
  app.put("/api/products/:id", authMiddleware, editProduct);
  app.delete("/api/products/:id", authMiddleware, removeProduct);
  app.patch(
    "/api/products/:id/toggle-pause",
    authMiddleware,
    togglePauseProduct,
  );

  // Cart and order routes (customer routes)
  app.get("/api/cart", authMiddleware, viewCart);
  app.post("/api/cart", authMiddleware, addProductToCart);
  app.put("/api/cart/:productId", authMiddleware, updateCart);
  app.delete("/api/cart/:productId", authMiddleware, deleteFromCart);

  // Order routes
  app.post("/api/checkout", authMiddleware, checkout);
  app.get("/api/orders", authMiddleware, getOrders);
  app.get(
    "/api/artisan/orders",
    authMiddleware,
    roleBasedAccess(["artisan"]),
    getArtistOrdersHandler,
  );
  app.patch(
    "/api/orders/:orderId/status",
    authMiddleware,
    updateOrderStatusHandler,
  );

  // Exhibition routes (public read, artisan/admin-only write)
  app.get("/api/exhibitions", listExhibitions);
  app.get("/api/exhibitions/:id", getExhibition);
  app.post(
    "/api/exhibitions",
    authMiddleware,
    roleBasedAccess(["artisan", "admin"]),
    createNewExhibition,
  );
  app.get(
    "/api/artisan/exhibitions",
    authMiddleware,
    roleBasedAccess(["artisan"]),
    getMyExhibitions,
  );
  app.put(
    "/api/exhibitions/:id",
    authMiddleware,
    roleBasedAccess(["artisan", "admin"]),
    editExhibition,
  );
  app.delete(
    "/api/exhibitions/:id",
    authMiddleware,
    roleBasedAccess(["artisan", "admin"]),
    removeExhibition,
  );
  app.post("/api/exhibitions/:exhibitionId/book", authMiddleware, bookExhibition);

  return app;
}
