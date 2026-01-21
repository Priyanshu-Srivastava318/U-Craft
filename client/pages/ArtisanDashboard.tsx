import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  TrendingUp,
  Eye,
  ShoppingBag,
  Clock,
  CheckCircle,
  Pause,
  Play,
  DollarSign,
  BarChart3,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  artisanName: string;
  image?: string;
  description?: string;
  createdBy: string;
  updatedAt: string;
  paused?: boolean;
}

interface Order {
  id: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  totalPrice: number;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  createdAt: string;
}

export default function ArtisanDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"products" | "orders">(
    "products",
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab === "products") {
      fetchProducts();
    } else {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/artisan/products", {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/artisan/orders", {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();
      setOrders(data.orders);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load orders");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      setDeletingId(productId);
      const response = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      setProducts(products.filter((p) => p.id !== productId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  };

  const handleTogglePause = async (productId: string) => {
    try {
      setTogglingId(productId);
      const response = await fetch(`/api/products/${productId}/toggle-pause`, {
        method: "PATCH",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to toggle product pause status");
      }

      const data = await response.json();
      setProducts(
        products.map((p) => (p.id === productId ? data.product : p)),
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to toggle product pause status",
      );
    } finally {
      setTogglingId(null);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      setUpdatingOrderId(orderId);
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to update order status");
      }

      const data = await response.json();
      setOrders(
        orders.map((o) => (o.id === orderId ? data.order : o)),
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update order status",
      );
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const getNextStatus = (currentStatus: string): string | null => {
    const statusProgression: Record<string, string> = {
      pending: "confirmed",
      confirmed: "shipped",
      shipped: "delivered",
    };
    return statusProgression[currentStatus] || null;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "shipped":
        return <Clock className="w-5 h-5 text-blue-500" />;
      case "confirmed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      confirmed: "Paid",
      pending: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
    };
    return statusMap[status] || (status.charAt(0).toUpperCase() + status.slice(1));
  };

  return (
    <ProtectedRoute requiredRole="artisan">
      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow py-12">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Artisan Dashboard</h1>
              <p className="text-lg text-muted-foreground">
                Manage your products and track your sales
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-border">
              <button
                onClick={() => setActiveTab("products")}
                className={`pb-3 px-2 font-semibold transition-colors ${
                  activeTab === "products"
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Products
              </button>
              <button
                onClick={() => setActiveTab("orders")}
                className={`pb-3 px-2 font-semibold transition-colors ${
                  activeTab === "orders"
                    ? "border-b-2 border-primary text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Orders History
              </button>
            </div>

            {/* Profile Summary */}
            {user && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-white border border-border rounded-xl p-6">
                    <p className="text-sm text-muted-foreground mb-1">
                      Artist Name
                    </p>
                    <p className="text-2xl font-bold">{user.name}</p>
                  </div>
                  <div className="bg-white border border-border rounded-xl p-6">
                    <p className="text-sm text-muted-foreground mb-1">
                      Total Products
                    </p>
                    <p className="text-2xl font-bold">{products.length}</p>
                  </div>
                  <div className="bg-white border border-border rounded-xl p-6">
                    <p className="text-sm text-muted-foreground mb-1">
                      Profile Status
                    </p>
                    <p className="text-2xl font-bold text-primary">Complete</p>
                  </div>
                </div>

                {/* Earnings Summary */}
                {activeTab === "orders" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-green-700 mb-1">
                            Total Earnings
                          </p>
                          <p className="text-3xl font-bold text-green-900">
                            ₹
                            {orders
                              .reduce((sum, o) => sum + o.totalPrice, 0)
                              .toLocaleString("en-IN")}
                          </p>
                        </div>
                        <DollarSign className="w-8 h-8 text-green-600" />
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-blue-700 mb-1">
                            Total Orders
                          </p>
                          <p className="text-3xl font-bold text-blue-900">
                            {orders.length}
                          </p>
                        </div>
                        <ShoppingBag className="w-8 h-8 text-blue-600" />
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm text-purple-700 mb-1">
                            Avg. Order Value
                          </p>
                          <p className="text-3xl font-bold text-purple-900">
                            ₹
                            {orders.length > 0
                              ? (
                                  orders.reduce(
                                    (sum, o) => sum + o.totalPrice,
                                    0,
                                  ) / orders.length
                                ).toLocaleString("en-IN", {
                                  maximumFractionDigits: 0,
                                })
                              : "0"}
                          </p>
                        </div>
                        <BarChart3 className="w-8 h-8 text-purple-600" />
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Error message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {/* Products Tab */}
            {activeTab === "products" && (
              <>
                {/* Create Product Button */}
                <div className="mb-8">
                  <Link
                    to="/artisan/products/create"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                  >
                    <Plus className="w-5 h-5" />
                    Create New Product
                  </Link>
                </div>

                {/* Products Table/Grid */}
                {isLoading ? (
                  <div className="text-center py-16">
                    <div className="inline-block animate-spin h-8 w-8 text-primary"></div>
                    <p className="text-muted-foreground mt-2">
                      Loading products...
                    </p>
                  </div>
                ) : products.length === 0 ? (
                  <div className="bg-muted rounded-xl p-12 text-center">
                    <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground mb-4">
                      You haven't created any products yet
                    </p>
                    <Link
                      to="/artisan/products/create"
                      className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
                    >
                      Create Your First Product
                    </Link>
                  </div>
                ) : (
                  <div className="bg-white border border-border rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-muted border-b border-border">
                          <tr>
                            <th className="px-6 py-3 text-left text-sm font-semibold">
                              Product
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold">
                              Category
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold">
                              Price
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold">
                              Status
                            </th>
                            <th className="px-6 py-3 text-left text-sm font-semibold">
                              Created
                            </th>
                            <th className="px-6 py-3 text-right text-sm font-semibold">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {products.map((product) => (
                            <tr
                              key={product.id}
                              className="hover:bg-muted/50 transition-colors"
                            >
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-muted rounded flex items-center justify-center text-xl">
                                    {product.image || "🎨"}
                                  </div>
                                  <div>
                                    <p className="font-semibold">{product.name}</p>
                                    <p className="text-xs text-muted-foreground">
                                      {product.region}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm">
                                {product.category}
                              </td>
                              <td className="px-6 py-4 font-semibold">
                                ₹{product.price.toLocaleString("en-IN")}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                {product.paused ? (
                                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-xs font-medium">
                                    <Pause className="w-3 h-3" />
                                    Paused
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                                    <Play className="w-3 h-3" />
                                    Active
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-sm text-muted-foreground">
                                {new Date(product.updatedAt).toLocaleDateString()}
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex justify-end gap-2">
                                  <button
                                    onClick={() => handleTogglePause(product.id)}
                                    disabled={togglingId === product.id}
                                    className="p-2 hover:bg-muted rounded transition-colors disabled:opacity-50"
                                    title={product.paused ? "Unpause" : "Pause"}
                                  >
                                    {product.paused ? (
                                      <Play className="w-4 h-4 text-blue-500" />
                                    ) : (
                                      <Pause className="w-4 h-4 text-yellow-500" />
                                    )}
                                  </button>
                                  <Link
                                    to={`/artisan/products/${product.id}/edit`}
                                    className="p-2 hover:bg-muted rounded transition-colors"
                                    title="Edit"
                                  >
                                    <Edit className="w-4 h-4 text-primary" />
                                  </Link>
                                  <button
                                    onClick={() => handleDelete(product.id)}
                                    disabled={deletingId === product.id}
                                    className="p-2 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                                    title="Delete"
                                  >
                                    <Trash2 className="w-4 h-4 text-red-500" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <>
                {isLoading ? (
                  <div className="text-center py-16">
                    <div className="inline-block animate-spin h-8 w-8 text-primary"></div>
                    <p className="text-muted-foreground mt-2">
                      Loading orders...
                    </p>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="bg-muted rounded-xl p-12 text-center">
                    <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground">
                      No orders yet
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-6">
                    {orders.map((order) => {
                      const nextStatus = getNextStatus(order.status);
                      return (
                        <div
                          key={order.id}
                          className="bg-white border border-border rounded-xl p-6"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Order ID
                              </p>
                              <p className="font-mono font-semibold">{order.id}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(order.status)}
                              <span className="font-semibold">
                                {getStatusLabel(order.status)}
                              </span>
                            </div>
                          </div>

                          <div className="mb-4 pb-4 border-b border-border">
                            <p className="text-sm text-muted-foreground mb-2">
                              Items
                            </p>
                            <div className="space-y-2">
                              {order.items.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="flex justify-between text-sm"
                                >
                                  <span>
                                    {item.name} × {item.quantity}
                                  </span>
                                  <span>
                                    ₹
                                    {(item.price * item.quantity).toLocaleString(
                                      "en-IN",
                                    )}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex justify-between items-end gap-4">
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Ordered on{" "}
                                {new Date(order.createdAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </p>
                            </div>
                            <div className="flex items-center gap-4">
                              {nextStatus && (
                                <button
                                  onClick={() =>
                                    handleUpdateOrderStatus(order.id, nextStatus)
                                  }
                                  disabled={updatingOrderId === order.id}
                                  className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-shadow text-sm"
                                >
                                  {updatingOrderId === order.id
                                    ? "Updating..."
                                    : `Mark as ${getStatusLabel(nextStatus)}`}
                                </button>
                              )}
                              <div className="text-right">
                                <p className="text-sm text-muted-foreground">
                                  Total
                                </p>
                                <p className="text-2xl font-bold text-primary">
                                  ₹{order.totalPrice.toLocaleString("en-IN")}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
