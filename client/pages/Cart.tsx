import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/use-cart";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Trash2, AlertCircle, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const {
    cart,
    total,
    isLoading,
    error,
    removeItem,
    updateQuantity,
    clearCart: clearCartFromHook,
  } = useCart(user?.id || null);

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleRemoveItem = async (productId: string) => {
    try {
      await removeItem(productId);
    } catch (err) {
      // Error is handled in the hook
    }
  };

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    if (quantity < 1) return;

    try {
      await updateQuantity(productId, quantity);
    } catch (err) {
      // Error is handled in the hook
    }
  };

  const handleCheckout = async () => {
    try {
      setIsCheckingOut(true);
      const response = await fetch("/api/checkout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Checkout failed");
      }

      const data = await response.json();
      await clearCartFromHook();
      navigate(`/orders/${data.order.id}`);
    } catch (err) {
      // Error message is shown to user
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center justify-center py-12">
          <div className="text-center max-w-md">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
            <p className="text-muted-foreground mb-6">
              You need to be logged in to view your cart
            </p>
            <Link
              to="/login"
              className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
            >
              Sign In
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {isLoading ? (
              <div className="text-center py-16">
                <div className="inline-block animate-spin h-8 w-8 text-primary"></div>
                <p className="text-muted-foreground mt-2">Loading cart...</p>
              </div>
            ) : cart.length === 0 ? (
              <div className="bg-muted rounded-xl p-12 text-center">
                <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-6">
                  Your cart is empty
                </p>
                <Link
                  to="/shop"
                  className="inline-block px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                  <div className="bg-white border border-border rounded-xl overflow-hidden">
                    <div className="divide-y divide-border">
                      {cart.map((item) => (
                        <div
                          key={item.productId}
                          className="p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex-grow">
                            <p className="font-semibold text-lg">{item.name}</p>
                            <p className="text-muted-foreground">
                              ₹{item.price.toLocaleString("en-IN")} each
                            </p>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  handleUpdateQuantity(
                                    item.productId,
                                    item.quantity - 1,
                                  )
                                }
                                className="px-2 py-1 border border-border rounded hover:bg-muted"
                              >
                                −
                              </button>
                              <span className="w-8 text-center font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  handleUpdateQuantity(
                                    item.productId,
                                    item.quantity + 1,
                                  )
                                }
                                className="px-2 py-1 border border-border rounded hover:bg-muted"
                              >
                                +
                              </button>
                            </div>

                            <p className="font-bold w-24 text-right">
                              ₹
                              {(item.price * item.quantity).toLocaleString(
                                "en-IN",
                              )}
                            </p>

                            <button
                              onClick={() => handleRemoveItem(item.productId)}
                              className="p-2 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 className="w-5 h-5 text-red-500" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                  <div className="bg-white border border-border rounded-xl p-6 sticky top-24">
                    <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                    <div className="space-y-3 mb-6 pb-6 border-b border-border">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>₹{total.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>Free</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tax</span>
                        <span>Calculated at checkout</span>
                      </div>
                    </div>

                    <div className="flex justify-between mb-6 text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">
                        ₹{total.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <button
                      onClick={handleCheckout}
                      disabled={isCheckingOut}
                      className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-shadow mb-3"
                    >
                      {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
                    </button>

                    <Link
                      to="/shop"
                      className="block text-center py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
