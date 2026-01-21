import { useState, useEffect, useCallback } from "react";

export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

const CART_STORAGE_KEY = "ucraft_cart";

export const useCart = (userId: string | null) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (userId) {
      fetchCart();
    } else {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    const newTotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    setTotal(newTotal);
  }, [cart]);

  const fetchCart = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/cart", { credentials: "include" });

      if (!response.ok) {
        throw new Error("Failed to fetch cart");
      }

      const data = await response.json();
      setCart(data.cart);
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify({
          userId,
          items: data.cart,
          timestamp: Date.now(),
        }),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load cart");
    } finally {
      setIsLoading(false);
    }
  };

  const addItem = useCallback(
    async (productId: string, quantity: number, price: number, name: string) => {
      try {
        const response = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ productId, quantity }),
        });

        if (!response.ok) {
          throw new Error("Failed to add to cart");
        }

        const data = await response.json();
        setCart(data.cart);
        localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify({
            userId,
            items: data.cart,
            timestamp: Date.now(),
          }),
        );
        return data.cart;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to add to cart");
        throw err;
      }
    },
    [userId],
  );

  const removeItem = useCallback(
    async (productId: string) => {
      try {
        const response = await fetch(`/api/cart/${productId}`, {
          method: "DELETE",
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Failed to remove item");
        }

        const data = await response.json();
        setCart(data.cart);
        localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify({
            userId,
            items: data.cart,
            timestamp: Date.now(),
          }),
        );
        return data.cart;
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to remove item");
        throw err;
      }
    },
    [userId],
  );

  const updateQuantity = useCallback(
    async (productId: string, quantity: number) => {
      if (quantity < 1) return;

      try {
        const response = await fetch(`/api/cart/${productId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ quantity }),
        });

        if (!response.ok) {
          throw new Error("Failed to update quantity");
        }

        const data = await response.json();
        setCart(data.cart);
        localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify({
            userId,
            items: data.cart,
            timestamp: Date.now(),
          }),
        );
        return data.cart;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to update quantity",
        );
        throw err;
      }
    },
    [userId],
  );

  const clearCart = useCallback(async () => {
    try {
      setCart([]);
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to clear cart");
      throw err;
    }
  }, []);

  const getCartCount = useCallback(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  return {
    cart,
    total,
    isLoading,
    error,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getCartCount,
    setError,
  };
};
