export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
  name: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalPrice: number;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  createdAt: string;
  updatedAt: string;
}

let carts: Map<string, CartItem[]> = new Map();
let orders: Map<string, Order> = new Map();
let nextOrderId = 1;

// Cart operations
export const getCart = async (userId: string): Promise<CartItem[]> => {
  return carts.get(userId) || [];
};

export const addToCart = async (
  userId: string,
  item: CartItem,
): Promise<CartItem[]> => {
  const cart = carts.get(userId) || [];

  // Check if item already in cart
  const existingItem = cart.find((i) => i.productId === item.productId);
  if (existingItem) {
    existingItem.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  carts.set(userId, cart);
  return cart;
};

export const removeFromCart = async (
  userId: string,
  productId: string,
): Promise<CartItem[]> => {
  const cart = carts.get(userId) || [];
  const filtered = cart.filter((i) => i.productId !== productId);
  carts.set(userId, filtered);
  return filtered;
};

export const updateCartItem = async (
  userId: string,
  productId: string,
  quantity: number,
): Promise<CartItem[]> => {
  const cart = carts.get(userId) || [];
  const item = cart.find((i) => i.productId === productId);

  if (item) {
    if (quantity <= 0) {
      return removeFromCart(userId, productId);
    }
    item.quantity = quantity;
  }

  carts.set(userId, cart);
  return cart;
};

export const clearCart = async (userId: string): Promise<void> => {
  carts.delete(userId);
};

// Order operations
export const createOrder = async (
  userId: string,
  items: CartItem[],
): Promise<Order> => {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const orderId = `order_${nextOrderId++}`;
  const now = new Date().toISOString();

  const order: Order = {
    id: orderId,
    userId,
    items,
    totalPrice,
    status: "confirmed",
    createdAt: now,
    updatedAt: now,
  };

  orders.set(orderId, order);
  await clearCart(userId);

  return order;
};

export const getOrderById = async (orderId: string): Promise<Order | null> => {
  return orders.get(orderId) || null;
};

export const getUserOrders = async (userId: string): Promise<Order[]> => {
  return Array.from(orders.values()).filter((o) => o.userId === userId);
};

export const updateOrderStatus = async (
  orderId: string,
  status: "pending" | "confirmed" | "shipped" | "delivered",
): Promise<Order | null> => {
  const order = orders.get(orderId);
  if (!order) return null;

  order.status = status;
  order.updatedAt = new Date().toISOString();
  orders.set(orderId, order);

  return order;
};

export const getArtistOrders = async (
  artistUserId: string,
  productsByArtist: string[],
): Promise<Order[]> => {
  return Array.from(orders.values()).filter((order) =>
    order.items.some((item) => productsByArtist.includes(item.productId)),
  );
};
