import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AlertCircle, ShoppingBag, Clock, CheckCircle, Mail, User } from "lucide-react";

interface Order {
  id: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  totalPrice: number;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  createdAt: string;
}

export default function CustomerProfile() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/orders", { credentials: "include" });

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
    <ProtectedRoute requiredRole="customer">
      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow py-12">
          <div className="container mx-auto px-4">
            {/* Profile Header */}
            <div className="mb-12">
              <h1 className="text-4xl font-bold mb-2">My Profile</h1>
              <p className="text-lg text-muted-foreground">
                Manage your account and view your orders
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {/* Profile Information */}
            {user && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-white border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-xl font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <User className="w-5 h-5 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">Name</p>
                      </div>
                      <p className="text-xl font-bold">{user.name}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-muted-foreground mt-2" />
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">
                        Email Address
                      </p>
                      <p className="text-lg font-semibold break-all">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-border rounded-xl p-6">
                  <p className="text-sm text-muted-foreground mb-1">
                    Member Since
                  </p>
                  <p className="text-xl font-bold">
                    {new Date(user.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>

                <div className="bg-white border border-border rounded-xl p-6">
                  <p className="text-sm text-muted-foreground mb-1">
                    Total Orders
                  </p>
                  <p className="text-xl font-bold">{orders.length}</p>
                </div>
              </div>
            )}

            {/* Order History */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Order History</h2>

              {isLoading ? (
                <div className="text-center py-16">
                  <div className="inline-block animate-spin h-8 w-8 text-primary"></div>
                  <p className="text-muted-foreground mt-2">Loading orders...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-muted rounded-xl p-12 text-center">
                  <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground mb-6">
                    You haven't placed any orders yet
                  </p>
                  <Link
                    to="/shop"
                    className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="grid gap-6">
                  {orders.map((order) => (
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

                      <div className="flex justify-between items-end">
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
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Total</p>
                          <p className="text-2xl font-bold text-primary">
                            ₹{order.totalPrice.toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
