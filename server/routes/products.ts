import { RequestHandler } from "express";
import {
  createProduct,
  getProductById,
  getProductsByArtisan,
  getAllProducts,
  updateProduct,
  deleteProduct,
  toggleProductPause,
} from "../utils/productStore";

export const listProducts: RequestHandler = async (req, res) => {
  try {
    const allProducts = await getAllProducts();
    const products = allProducts.filter((p) => !p.paused);
    return res.json({ products });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch products" });
  }
};

export const getProduct: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getProductById(id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.json({ product });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch product" });
  }
};

export const createNewProduct: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res
        .status(403)
        .json({ error: "Only artisans can create products" });
    }

    const { name, price, category, region, artisanName, description, image } =
      req.body;

    if (
      !name ||
      !price ||
      !category ||
      !region ||
      !artisanName ||
      !description
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    if (price <= 0) {
      return res.status(400).json({ error: "Price must be greater than 0" });
    }

    const product = await createProduct(req.user.userId, {
      name,
      price,
      category,
      region,
      artisanName,
      description,
      image,
    });

    return res.status(201).json({ product });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create product";
    return res.status(500).json({ error: message });
  }
};

export const getMyProducts: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res
        .status(403)
        .json({ error: "Only artisans can view their products" });
    }

    const products = await getProductsByArtisan(req.user.userId);
    return res.json({ products });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch your products" });
  }
};

export const editProduct: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res.status(403).json({ error: "Only artisans can edit products" });
    }

    const { id } = req.params;
    const { name, price, category, region, description, image } = req.body;

    const updated = await updateProduct(req.user.userId, id, {
      name,
      price,
      category,
      region,
      description,
      image,
    });

    if (!updated) {
      return res
        .status(404)
        .json({ error: "Product not found or not owned by you" });
    }

    return res.json({ product: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update product";
    return res.status(500).json({ error: message });
  }
};

export const removeProduct: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res
        .status(403)
        .json({ error: "Only artisans can delete products" });
    }

    const { id } = req.params;
    const success = await deleteProduct(id, req.user.userId);

    if (!success) {
      return res
        .status(404)
        .json({ error: "Product not found or not owned by you" });
    }

    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete product" });
  }
};

export const togglePauseProduct: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res
        .status(403)
        .json({ error: "Only artisans can toggle product pause status" });
    }

    const { id } = req.params;
    const product = await toggleProductPause(id, req.user.userId);

    if (!product) {
      return res
        .status(404)
        .json({ error: "Product not found or not owned by you" });
    }

    return res.json({ product });
  } catch (error) {
    return res.status(500).json({ error: "Failed to toggle product pause" });
  }
};
