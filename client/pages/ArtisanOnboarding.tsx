import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AlertCircle, CheckCircle } from "lucide-react";
import { crafts } from "@/lib/mockData";

export default function ArtisanOnboarding() {
  const [craft, setCraft] = useState("");
  const [bio, setBio] = useState("");
  const [region, setRegion] = useState("");
  const [yearsExperience, setYearsExperience] = useState<number | "">("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const regions = [
    "Gujarat",
    "Delhi",
    "Bangalore",
    "Jaipur",
    "Mumbai",
    "Goa",
    "Lucknow",
    "Kathmandu",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!craft || !bio || !region || yearsExperience === "") {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/artisan/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          craft,
          bio,
          region,
          yearsExperience: Number(yearsExperience),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Onboarding failed");
      }

      setSuccess(true);
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Onboarding failed");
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
            <div className="bg-white border border-border rounded-xl p-8 md:p-12">
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">
                  Complete Your Artisan Profile
                </h1>
                <p className="text-lg text-muted-foreground">
                  Tell us about your craft and let customers discover your work
                </p>
              </div>

              {success && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <p className="text-green-700 text-sm">
                    Profile completed successfully! Redirecting...
                  </p>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    What is your craft? *
                  </label>
                  <select
                    value={craft}
                    onChange={(e) => setCraft(e.target.value)}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  >
                    <option value="">Select your craft</option>
                    {crafts.slice(1).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    About Your Work (Bio) *
                  </label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={5}
                    placeholder="Tell customers about your craft, inspiration, and unique approach..."
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {bio.length}/500 characters
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Region / Location *
                    </label>
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    >
                      <option value="">Select region</option>
                      {regions.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Years of Experience *
                    </label>
                    <input
                      type="number"
                      value={yearsExperience}
                      onChange={(e) =>
                        setYearsExperience(
                          e.target.value ? parseInt(e.target.value) : "",
                        )
                      }
                      min="0"
                      max="70"
                      placeholder="e.g., 5"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || success}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-shadow"
                >
                  {isLoading ? "Completing Profile..." : "Complete Profile"}
                </button>
              </form>

              <p className="text-sm text-muted-foreground text-center mt-6">
                You can update your profile anytime from your account settings
              </p>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  );
}
