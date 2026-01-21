import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AlertCircle, CheckCircle } from "lucide-react";

interface FormData {
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  ticketPrice: number | "";
  capacity: number | "";
  image: string;
  status: "draft" | "active";
}

export default function CreateExhibition() {
  const { id } = useParams();
  const isEditing = !!id;
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<FormData>({
    title: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    ticketPrice: "",
    capacity: "",
    image: "🎨",
    status: "active",
  });

  const [isLoading, setIsLoading] = useState(isEditing);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isEditing) {
      fetchExhibition();
    }
  }, [id]);

  const fetchExhibition = async () => {
    try {
      const response = await fetch(`/api/exhibitions/${id}`, {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Exhibition not found");
      }

      const data = await response.json();
      setForm({
        title: data.exhibition.title,
        description: data.exhibition.description,
        location: data.exhibition.location,
        startDate: data.exhibition.startDate.split("T")[0],
        endDate: data.exhibition.endDate.split("T")[0],
        ticketPrice: data.exhibition.ticketPrice,
        capacity: data.exhibition.capacity,
        image: data.exhibition.image || "🎨",
        status: data.exhibition.status,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load exhibition");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "ticketPrice" || name === "capacity"
          ? value
            ? parseFloat(value)
            : ""
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (
      !form.title ||
      !form.description ||
      !form.location ||
      !form.startDate ||
      !form.endDate ||
      form.ticketPrice === "" ||
      form.capacity === "" ||
      !form.image
    ) {
      setError("Please fill in all fields");
      return;
    }

    if (new Date(form.startDate) >= new Date(form.endDate)) {
      setError("End date must be after start date");
      return;
    }

    if ((form.ticketPrice as number) < 0 || (form.capacity as number) < 1) {
      setError("Ticket price must be >= 0 and capacity >= 1");
      return;
    }

    setIsLoading(true);

    try {
      const method = isEditing ? "PUT" : "POST";
      const url = isEditing ? `/api/exhibitions/${id}` : "/api/exhibitions";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...form,
          startDate: new Date(form.startDate).toISOString(),
          endDate: new Date(form.endDate).toISOString(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to save exhibition");
      }

      setSuccess(true);
      setTimeout(() => navigate("/exhibitions"), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save exhibition");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ProtectedRoute requiredRole="artisan">
      <div className="flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow py-12">
          <div className="container mx-auto px-4 max-w-2xl">
            <h1 className="text-4xl font-bold mb-2">
              {isEditing ? "Edit Exhibition" : "Create New Exhibition"}
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              {isEditing
                ? "Update your exhibition details"
                : "Organize a virtual exhibition to showcase handmade art"}
            </p>

            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <p className="text-green-700 text-sm">
                  Exhibition saved successfully! Redirecting...
                </p>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="bg-white border border-border rounded-xl p-8"
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Exhibition Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g., Summer Craft Festival 2024"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Description *
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your exhibition, what artisans will showcase, etc..."
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      placeholder="e.g., Virtual / Delhi"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Exhibition Icon/Emoji *
                    </label>
                    <input
                      type="text"
                      name="image"
                      value={form.image}
                      onChange={handleChange}
                      placeholder="🎨"
                      maxLength="2"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-center text-2xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      End Date *
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      value={form.endDate}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Ticket Price (₹) *
                    </label>
                    <input
                      type="number"
                      name="ticketPrice"
                      value={form.ticketPrice}
                      onChange={handleChange}
                      placeholder="499"
                      min="0"
                      step="1"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Capacity (Max Attendees) *
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      value={form.capacity}
                      onChange={handleChange}
                      placeholder="100"
                      min="1"
                      step="1"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="active">Active (Public)</option>
                    <option value="draft">Draft (Private)</option>
                  </select>
                  <p className="text-xs text-muted-foreground mt-1">
                    Public exhibitions appear in the listings
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    disabled={isLoading || success}
                    className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-shadow"
                  >
                    {isLoading
                      ? isEditing
                        ? "Updating..."
                        : "Creating..."
                      : isEditing
                        ? "Update Exhibition"
                        : "Create Exhibition"}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/exhibitions")}
                    className="flex-1 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
