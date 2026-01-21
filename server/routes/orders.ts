import { RequestHandler } from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateCartItem,
  clearCart,
  createOrder,
  getUserOrders,
  updateOrderStatus,
  getArtistOrders,
} from "../utils/orderStore";
import { getProductById, getProductsByArtisan } from "../utils/productStore";

export const viewCart: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const cart = await getCart(req.user.userId);
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return res.json({ cart, total });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch cart" });
  }
};

export const addProductToCart: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { productId, quantity } = req.body;

    if (!productId || quantity <= 0) {
      return res.status(400).json({ error: "Invalid product or quantity" });
    }

    const product = await getProductById(productId);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    const cart = await addToCart(req.user.userId, {
      productId,
      quantity,
      price: product.price,
      name: product.name,
    });

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return res.json({ cart, total });
  } catch (error) {
    return res.status(500).json({ error: "Failed to add to cart" });
  }
};

export const deleteFromCart: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { productId } = req.params;
    const cart = await removeFromCart(req.user.userId, productId);
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return res.json({ cart, total });
  } catch (error) {
    return res.status(500).json({ error: "Failed to remove from cart" });
  }
};

export const updateCart: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const { productId } = req.params;
    const { quantity } = req.body;

    if (quantity < 0) {
      return res.status(400).json({ error: "Invalid quantity" });
    }

    const cart = await updateCartItem(req.user.userId, productId, quantity);
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return res.json({ cart, total });
  } catch (error) {
    return res.status(500).json({ error: "Failed to update cart" });
  }
};

export const checkout: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const cart = await getCart(req.user.userId);

    if (cart.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const order = await createOrder(req.user.userId, cart);

    return res.status(201).json({ order });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout failed";
    return res.status(500).json({ error: message });
  }
};

export const getOrders: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const orders = await getUserOrders(req.user.userId);
    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const getArtistOrdersHandler: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    const artistProducts = await getProductsByArtisan(req.user.userId);
    const productIds = artistProducts.map((p) => p.id);

    const orders = await getArtistOrders(req.user.userId, productIds);
    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch artist orders" });
  }
};

export const updateOrderStatusHandler: RequestHandler = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    if (req.user.role !== "artisan") {
      return res
        .status(403)
        .json({ error: "Only artisans can update order status" });
    }

    const { orderId } = req.params;
    const { status } = req.body;

    if (!status || !["pending", "confirmed", "shipped", "delivered"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const artistProducts = await getProductsByArtisan(req.user.userId);
    const productIds = artistProducts.map((p) => p.id);
    const artistOrders = await getArtistOrders(req.user.userId, productIds);

    const order = artistOrders.find((o) => o.id === orderId);
    if (!order) {
      return res
        .status(404)
        .json({ error: "Order not found or not owned by you" });
    }

    const updated = await updateOrderStatus(orderId, status);
    return res.json({ order: updated });
  } catch (error) {
    return res.status(500).json({ error: "Failed to update order status" });
  }
};
