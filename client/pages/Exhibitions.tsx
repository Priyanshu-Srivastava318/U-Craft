import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import {
  Sparkles,
  Calendar,
  MapPin,
  Users,
  Heart,
  Plus,
  AlertCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface Exhibition {
  id: string;
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  ticketPrice: number;
  capacity: number;
  attendees: number;
  image: string;
  createdByName: string;
  status: string;
  createdAt: string;
}

const exhibitionQuotes = [
  {
    quote:
      "Art washes away from the soul the dust of everyday life.",
    author: "Pablo Picasso",
  },
  {
    quote:
      "Every artist dips his brush in his own soul, and paints his own nature into his pictures.",
    author: "Henry Ward Beecher",
  },
  {
    quote:
      "The purpose of art is washing the dust of daily life off our souls.",
    author: "Pablo Picasso",
  },
  {
    quote:
      "Art enables us to find ourselves and lose ourselves at the same time.",
    author: "Thomas Merton",
  },
];

export default function Exhibitions() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [exhibitions, setExhibitions] = useState<Exhibition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(
    null,
  );
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    fetchExhibitions();
  }, []);

  const fetchExhibitions = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/exhibitions");
      if (!response.ok) {
        throw new Error("Failed to fetch exhibitions");
      }
      const data = await response.json();
      setExhibitions(data.exhibitions || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load exhibitions",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookTicket = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to book tickets");
      navigate("/login");
      return;
    }

    if (!selectedExhibition) return;

    try {
      setIsBooking(true);
      const response = await fetch(
        `/api/exhibitions/${selectedExhibition.id}/book`,
        {
          method: "POST",
          credentials: "include",
        },
      );

      if (!response.ok) {
        throw new Error("Failed to book ticket");
      }

      toast.success("Ticket booked successfully!");
      setShowBookingModal(false);
      fetchExhibitions();
    } catch (err) {
      toast.error("Failed to book ticket");
    } finally {
      setIsBooking(false);
    }
  };

  const isArtisanOrAdmin = user?.role === "artisan" || user?.role === "admin";

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {/* Hero Section with Quotes */}
        <section className="bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Sparkles className="w-6 h-6" />
                <span className="text-sm font-semibold tracking-widest uppercase">
                  Virtual Exhibitions
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Experience Art Like Never Before
              </h1>

              <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
                Discover curated exhibitions showcasing exceptional handmade art
                and crafts from talented artisans worldwide.
              </p>

              {isArtisanOrAdmin && (
                <Link
                  to="/exhibitions/create"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Create Exhibition
                </Link>
              )}
            </div>

            {/* Featured Quote */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto border border-white/20">
              <p className="text-lg md:text-xl text-white/90 italic mb-4">
                "{exhibitionQuotes[0].quote}"
              </p>
              <p className="text-sm text-purple-200">
                — {exhibitionQuotes[0].author}
              </p>
            </div>
          </div>
        </section>


        {/* Active Exhibitions Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Upcoming Exhibitions
            </h2>
            <p className="text-muted-foreground mb-12 text-lg">
              Be part of exclusive virtual art experiences
            </p>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin h-8 w-8 text-primary"></div>
                <p className="text-muted-foreground mt-2">Loading exhibitions...</p>
              </div>
            ) : error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-700">{error}</p>
              </div>
            ) : exhibitions.length === 0 ? (
              <div className="bg-white border border-border rounded-xl p-12 text-center">
                <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg text-muted-foreground mb-4">
                  No exhibitions available at the moment
                </p>
                {isArtisanOrAdmin && (
                  <Link
                    to="/exhibitions/create"
                    className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Create First Exhibition
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {exhibitions.map((exhibition) => (
                  <div
                    key={exhibition.id}
                    className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
                  >
                    {/* Exhibition Image Header */}
                    <div className="aspect-video bg-gradient-to-br from-purple-200 to-indigo-200 flex items-center justify-center text-5xl">
                      {exhibition.image}
                    </div>

                    {/* Exhibition Content */}
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">
                        {exhibition.title}
                      </h3>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {exhibition.description}
                      </p>

                      <div className="space-y-2 mb-6 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{exhibition.location}</span>
                        </div>

                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(exhibition.startDate).toLocaleDateString(
                              "en-IN",
                            )}{" "}
                            -{" "}
                            {new Date(exhibition.endDate).toLocaleDateString(
                              "en-IN",
                            )}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span>
                            {exhibition.attendees} / {exhibition.capacity} booked
                          </span>
                        </div>
                      </div>

                      {/* Payment Card Section */}
                      <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-4 mb-4 border border-slate-200">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-muted-foreground">
                            Ticket Price
                          </span>
                          <span className="text-2xl font-bold text-primary">
                            ₹{exhibition.ticketPrice.toLocaleString("en-IN")}
                          </span>
                        </div>

                        {/* Dummy Payment Gateway UI */}
                        <div className="bg-white rounded p-3 mb-3 text-xs">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                            <span className="font-semibold">Payment Gateway</span>
                          </div>
                          <p className="text-muted-foreground text-xs">
                            Razorpay • Stripe Ready
                          </p>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedExhibition(exhibition);
                            setShowBookingModal(true);
                          }}
                          disabled={exhibition.attendees >= exhibition.capacity}
                          className="w-full py-2 bg-gradient-to-r from-primary to-secondary text-white rounded font-semibold text-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-shadow"
                        >
                          {exhibition.attendees >= exhibition.capacity
                            ? "Fully Booked"
                            : "Book Ticket"}
                        </button>
                      </div>

                      <p className="text-xs text-muted-foreground text-center">
                        Curated by {exhibition.createdByName}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 md:py-24 container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Why Choose U-Craft Exhibitions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-border rounded-lg p-8">
              <Sparkles className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Curated Experience</h3>
              <p className="text-muted-foreground">
                Every exhibition is carefully curated to showcase exceptional
                handmade art from talented artisans.
              </p>
            </div>

            <div className="bg-white border border-border rounded-lg p-8">
              <Users className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Community Driven</h3>
              <p className="text-muted-foreground">
                Connect with fellow art enthusiasts and support artisans
                directly through exclusive exhibitions.
              </p>
            </div>

            <div className="bg-white border border-border rounded-lg p-8">
              <Heart className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-3">Direct Support</h3>
              <p className="text-muted-foreground">
                Your ticket purchases directly support artisans and their craft
                traditions.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      {showBookingModal && selectedExhibition && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h3 className="text-2xl font-bold mb-4">Complete Your Booking</h3>

            <div className="bg-muted rounded-lg p-4 mb-6">
              <h4 className="font-bold mb-2">{selectedExhibition.title}</h4>
              <p className="text-sm text-muted-foreground mb-3">
                {selectedExhibition.description}
              </p>

              <div className="border-t border-border pt-3">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-muted-foreground">Ticket Price:</span>
                  <span className="font-bold">
                    ₹{selectedExhibition.ticketPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Convenience Fee:</span>
                  <span className="font-bold">₹0 (Dummy Mode)</span>
                </div>
              </div>
            </div>

            {/* Payment Gateway Mock */}
            <div className="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
              <p className="text-xs font-semibold text-muted-foreground mb-3">
                Payment Method
              </p>
              <div className="flex gap-2 mb-3">
                <button className="flex-1 py-2 border-2 border-primary text-primary rounded font-semibold text-sm">
                  Card
                </button>
                <button className="flex-1 py-2 border border-gray-300 text-muted-foreground rounded font-semibold text-sm hover:border-gray-400">
                  UPI
                </button>
                <button className="flex-1 py-2 border border-gray-300 text-muted-foreground rounded font-semibold text-sm hover:border-gray-400">
                  Wallet
                </button>
              </div>

              <div className="bg-white rounded p-3 text-xs space-y-2">
                <p className="text-muted-foreground">
                  🔒 Secured by Razorpay (Mock Mode)
                </p>
                <p className="text-green-600 font-semibold">
                  ✓ Payment gateway ready for production
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowBookingModal(false)}
                className="flex-1 py-2 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleBookTicket}
                disabled={isBooking}
                className="flex-1 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 transition-shadow"
              >
                {isBooking ? "Processing..." : "Pay & Book Ticket"}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
