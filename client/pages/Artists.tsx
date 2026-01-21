import { useState, useMemo, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Search, MapPin, Award, ShoppingBag, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { crafts } from "@/lib/mockData";

interface ArtisanProfile {
  id: string;
  userId: string;
  craft: string;
  bio: string;
  region: string;
  yearsExperience: number;
  image?: string;
  verified: boolean;
  createdAt: string;
}

export default function Artists() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCraft, setSelectedCraft] = useState("All Crafts");
  const [artisans, setArtisans] = useState<ArtisanProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchArtisans();
  }, []);

  const fetchArtisans = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/artisans");
      if (!response.ok) {
        throw new Error("Failed to fetch artisans");
      }
      const data = await response.json();
      setArtisans(data.artisans || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load artisans");
      setArtisans([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Featured artisans (those marked as verified or first ones if any)
  const featuredArtisans = artisans.filter((a) => a.verified).slice(0, 3);
  const featuredArtisan = featuredArtisans[0] || artisans[0];

  // Filter artisans
  const filteredArtisans = useMemo(() => {
    let filtered = artisans;

    if (selectedCraft !== "All Crafts") {
      filtered = filtered.filter((a) => a.craft === selectedCraft);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (a) =>
          a.craft.toLowerCase().includes(query) ||
          a.region.toLowerCase().includes(query) ||
          a.bio.toLowerCase().includes(query),
      );
    }

    return filtered;
  }, [artisans, selectedCraft, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-gradient-to-br from-primary/10 to-secondary/10 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Meet Our Artisans
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Discover talented creators from across South Asia, each bringing
              unique perspectives and skills to their craft.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 md:py-16">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {isLoading && (
            <div className="text-center py-16">
              <div className="inline-block animate-spin h-8 w-8 text-primary mb-2"></div>
              <p className="text-muted-foreground">Loading artisans...</p>
            </div>
          )}

          {!isLoading && featuredArtisan && (
            <section className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                Featured Artisan
              </h2>
              <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border-2 border-primary/20 rounded-2xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 p-8 md:p-12">
                  {/* Image */}
                  <div className="flex items-center justify-center">
                    <div className="w-64 h-64 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center text-9xl">
                      {featuredArtisan.image}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center">
                    <div className="mb-4 inline-flex w-fit px-3 py-1 bg-primary/20 rounded-full">
                      <span className="text-primary font-semibold text-sm">
                        Featured Artist
                      </span>
                    </div>
                    <h3 className="text-4xl font-bold mb-2">
                      {featuredArtisan.craft}
                    </h3>
                    <p className="text-lg text-muted-foreground font-semibold mb-2">
                      Artisan Craftsperson
                    </p>
                    <div className="flex items-center gap-2 text-muted-foreground mb-6">
                      <MapPin className="w-5 h-5" />
                      <span>{featuredArtisan.region}</span>
                    </div>

                    <p className="text-lg leading-relaxed mb-6">
                      {featuredArtisan.bio}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="text-center p-4 bg-white rounded-lg border border-border">
                        <div className="text-2xl font-bold text-primary">
                          {featuredArtisan.yearsExperience}+
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Years Experience
                        </p>
                      </div>
                      <div className="text-center p-4 bg-white rounded-lg border border-border">
                        <div className="text-2xl font-bold text-primary">
                          {featuredArtisan.verified ? "✓" : "—"}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {featuredArtisan.verified ? "Verified" : "Artisan"}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/shop"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow w-fit"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Explore Their Products
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Artisans Directory */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              All Artisans ({filteredArtisans.length})
            </h2>

            {/* Search and Filters */}
            <div className="bg-white rounded-xl border border-border p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search artisans, crafts, regions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                {/* Craft Filter */}
                <select
                  value={selectedCraft}
                  onChange={(e) => setSelectedCraft(e.target.value)}
                  className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  {crafts.map((craft) => (
                    <option key={craft} value={craft}>
                      {craft}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Artisan Cards Grid */}
            {filteredArtisans.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArtisans.map((artisan) => (
                  <Link
                    key={artisan.id}
                    to="/shop"
                    className="group bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary/50"
                  >
                    {/* Image Section */}
                    <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-8xl group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                      {artisan.image || "✨"}
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                            {artisan.craft}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Artisan Craftsperson
                          </p>
                        </div>
                        {artisan.verified && (
                          <div className="flex-shrink-0">
                            <Award className="w-5 h-5 text-yellow-500" />
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-muted-foreground mb-4">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{artisan.region}</span>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {artisan.bio}
                      </p>

                      <div className="flex gap-4 mb-4 py-3 border-y border-border">
                        <div className="flex-1 text-center">
                          <div className="font-bold text-primary">
                            {artisan.yearsExperience}+
                          </div>
                          <p className="text-xs text-muted-foreground">Years</p>
                        </div>
                        <div className="flex-1 text-center">
                          <div className="font-bold text-primary">
                            {artisan.verified ? "✓" : "—"}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {artisan.verified ? "Verified" : "Member"}
                          </p>
                        </div>
                      </div>

                      <button className="w-full py-2 bg-primary text-white rounded-lg font-semibold hover:bg-secondary transition-colors group-hover:shadow-md">
                        View Products
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4">
                  No artisans found matching your search
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCraft("All Crafts");
                  }}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
