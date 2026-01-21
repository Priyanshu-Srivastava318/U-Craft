import { useParams, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CheckCircle, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface Order {
  id: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  totalPrice: number;
  status: string;
  createdAt: string;
}

export default function OrderSuccess() {
  const { orderId } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/orders", { credentials: "include" });

      if (!response.ok) {
        throw new Error("Failed to fetch order");
      }

      const data = await response.json();
      const foundOrder = data.orders.find((o: Order) => o.id === orderId);

      if (foundOrder) {
        setOrder(foundOrder);
      } else {
        setError("Order not found");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch order");
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      confirmed: "Paid",
      pending: "Processing",
      shipped: "Shipped",
      delivered: "Delivered",
    };
    return statusMap[status] || status;
  };

  if (!isLoading && error) {
    return (
      <ProtectedRoute>
        <div className="flex flex-col min-h-screen">
          <Header />

          <main className="flex-grow flex items-center justify-center py-12">
            <div className="container mx-auto px-4 max-w-2xl text-center">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />

              <h1 className="text-4xl font-bold mb-4">Order Not Found</h1>

              <p className="text-xl text-muted-foreground mb-8">{error}</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/orders"
                  className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                >
                  View My Orders
                </Link>
                <Link
                  to="/shop"
                  className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </main>

          <Footer />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow flex items-center justify-center py-12">
          <div className="container mx-auto px-4 max-w-2xl">
            {isLoading ? (
              <div className="text-center py-16">
                <div className="inline-block animate-spin h-8 w-8 text-primary"></div>
                <p className="text-muted-foreground mt-2">Loading order...</p>
              </div>
            ) : order ? (
              <>
                <div className="text-center mb-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />

                  <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>

                  <p className="text-xl text-muted-foreground mb-8">
                    Thank you for your order. Your artisan will begin crafting
                    your special item right away.
                  </p>
                </div>

                <div className="bg-muted rounded-xl p-8 mb-8">
                  <h2 className="font-bold text-lg mb-6">Order Details</h2>

                  <div className="space-y-4 mb-6 pb-6 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Order ID:</span>
                      <span className="font-mono font-semibold">{order.id}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-semibold text-green-600">
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Order Date:</span>
                      <span className="font-semibold">
                        {new Date(order.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Estimated Delivery:
                      </span>
                      <span className="font-semibold">7-10 business days</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-sm mb-3 text-muted-foreground">
                    Items Ordered
                  </h3>
                  <div className="space-y-2 mb-6 pb-6 border-b border-border">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between text-sm"
                      >
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-semibold">
                          ₹
                          {(item.price * item.quantity).toLocaleString(
                            "en-IN",
                          )}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total Amount:</span>
                    <span className="font-bold text-primary">
                      ₹{order.totalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <p className="text-center text-muted-foreground mb-8">
                  A confirmation email has been sent to your email address. You
                  can track your order from your account.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/orders"
                    className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow text-center"
                  >
                    View My Orders
                  </Link>
                  <Link
                    to="/shop"
                    className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors text-center"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </>
            ) : null}
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
