import { Product, ArtisanProfile } from "@shared/auth";

interface ProductWithId extends Omit<Product, "id"> {
  id?: string;
  createdBy: string; // userId of artisan
  updatedAt: string;
  paused?: boolean;
}

let products: Map<string, ProductWithId & { id: string }> = new Map();
let nextProductId = 1;

export const createProduct = async (
  userId: string,
  data: {
    name: string;
    price: number;
    category: string;
    region: string;
    artisanName: string;
    description: string;
    image?: string;
  },
): Promise<ProductWithId & { id: string }> => {
  const productId = `product_${nextProductId++}`;

  const product: ProductWithId & { id: string } = {
    id: productId,
    name: data.name,
    price: data.price,
    image: data.image || "🎨",
    category: data.category,
    region: data.region,
    artisanId: userId,
    artisanName: data.artisanName,
    rating: 0,
    reviews: 0,
    featured: false,
    createdAt: new Date(),
    createdBy: userId,
    updatedAt: new Date().toISOString(),
    description: data.description,
    paused: false,
  };

  products.set(productId, product);
  return product;
};

export const getProductById = async (
  productId: string,
): Promise<(ProductWithId & { id: string }) | null> => {
  return products.get(productId) || null;
};

export const getProductsByArtisan = async (
  userId: string,
): Promise<(ProductWithId & { id: string })[]> => {
  return Array.from(products.values()).filter((p) => p.createdBy === userId);
};

export const getAllProducts = async (): Promise<
  (ProductWithId & { id: string })[]
> => {
  return Array.from(products.values());
};

export const updateProduct = async (
  productId: string,
  userId: string,
  data: Partial<{
    name: string;
    price: number;
    category: string;
    region: string;
    description: string;
    image?: string;
  }>,
): Promise<(ProductWithId & { id: string }) | null> => {
  const product = products.get(productId);
  if (!product || product.createdBy !== userId) {
    return null;
  }

  const updated = {
    ...product,
    ...data,
    updatedAt: new Date().toISOString(),
  };

  products.set(productId, updated);
  return updated;
};

export const deleteProduct = async (
  productId: string,
  userId: string,
): Promise<boolean> => {
  const product = products.get(productId);
  if (!product || product.createdBy !== userId) {
    return false;
  }

  products.delete(productId);
  return true;
};

export const toggleProductPause = async (
  productId: string,
  userId: string,
): Promise<(ProductWithId & { id: string }) | null> => {
  const product = products.get(productId);
  if (!product || product.createdBy !== userId) {
    return null;
  }

  const updated = {
    ...product,
    paused: !product.paused,
    updatedAt: new Date().toISOString(),
  };

  products.set(productId, updated);
  return updated;
};
