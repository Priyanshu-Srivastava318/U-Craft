import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  LogOut,
  ArrowRight,
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/use-cart";
import { mockProducts, mockArtisans } from "@/lib/mockData";
import Logo from "@/components/Logo";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, isLoading, logout } = useAuth();
  const { cart } = useCart(user?.id || null);
  const navigate = useNavigate();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return { products: [], artisans: [] };

    const query = searchQuery.toLowerCase();

    const products = mockProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.artisanName.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query),
      )
      .slice(0, 5);

    const artisans = mockArtisans
      .filter(
        (a) =>
          a.name.toLowerCase().includes(query) ||
          a.craft.toLowerCase().includes(query) ||
          a.bio.toLowerCase().includes(query),
      )
      .slice(0, 5);

    return { products, artisans };
  }, [searchQuery]);

  const handleSearchSelect = (type: "product" | "artisan", id: string) => {
    if (type === "product") {
      navigate(`/shop?product=${id}`);
    } else {
      navigate(`/artists?artisan=${id}`);
    }
    setSearchQuery("");
    setIsSearchOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/");
    setIsUserMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center group hover:opacity-80 transition-opacity"
          >
            <Logo width={40} height={40} showText={true} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/shop"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Shop
            </Link>
            <Link
              to="/artists"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Artists
            </Link>
            <Link
              to="/exhibitions"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Exhibitions
            </Link>
            <Link
              to="/about"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              About
            </Link>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4 md:gap-6">
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <Search className="w-5 h-5 text-foreground" />
              </button>

              {isSearchOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsSearchOpen(false)}
                  />
                  <div className="absolute top-full right-0 mt-2 w-96 max-w-[90vw] bg-white border border-border rounded-lg shadow-xl z-50">
                    <div className="p-3 border-b border-border">
                      <input
                        type="text"
                        placeholder="Search products, artisans..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        autoFocus
                      />
                    </div>

                    {searchQuery.trim() ? (
                      <div className="max-h-96 overflow-y-auto">
                        {searchResults.products.length > 0 && (
                          <div className="px-3 py-2 border-b border-border">
                            <p className="text-xs font-semibold text-muted-foreground mb-2">
                              Products
                            </p>
                            {searchResults.products.map((product) => (
                              <button
                                key={product.id}
                                onClick={() =>
                                  handleSearchSelect("product", product.id)
                                }
                                className="w-full text-left px-3 py-2 hover:bg-muted rounded transition-colors flex items-start gap-3 mb-1"
                              >
                                <span className="text-2xl mt-1">
                                  {product.image}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">
                                    {product.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {product.artisanName}
                                  </p>
                                </div>
                                <span className="text-sm font-semibold text-primary whitespace-nowrap ml-2">
                                  ₹{product.price.toLocaleString("en-IN")}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {searchResults.artisans.length > 0 && (
                          <div className="px-3 py-2">
                            <p className="text-xs font-semibold text-muted-foreground mb-2">
                              Artisans
                            </p>
                            {searchResults.artisans.map((artisan) => (
                              <button
                                key={artisan.id}
                                onClick={() =>
                                  handleSearchSelect("artisan", artisan.id)
                                }
                                className="w-full text-left px-3 py-2 hover:bg-muted rounded transition-colors flex items-start gap-3 mb-1"
                              >
                                <span className="text-2xl mt-1">
                                  {artisan.image}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">
                                    {artisan.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground">
                                    {artisan.craft}
                                  </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-muted-foreground mt-1" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="px-4 py-8 text-center">
                        <Search className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Search for products or artisans
                        </p>
                      </div>
                    )}

                    {searchQuery.trim() &&
                      searchResults.products.length === 0 &&
                      searchResults.artisans.length === 0 && (
                        <div className="px-4 py-8 text-center">
                          <p className="text-sm text-muted-foreground">
                            No results found
                          </p>
                        </div>
                      )}
                  </div>
                </>
              )}
            </div>
            <Link
              to="/cart"
              className="relative p-2 hover:bg-muted rounded-lg transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-secondary rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {!isLoading && (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:inline-flex"
                >
                  {user ? (
                    <div className="w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  ) : (
                    <User className="w-5 h-5 text-foreground" />
                  )}
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-border rounded-lg shadow-lg z-50">
                    {user ? (
                      <>
                        <div className="px-4 py-3 border-b border-border">
                          <p className="font-semibold text-sm">{user.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {user.role === "artisan" ? "Artisan" : "Customer"}
                          </p>
                        </div>
                        {user.role === "customer" && (
                          <>
                            <Link
                              to="/profile"
                              className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              My Profile
                            </Link>
                            <Link
                              to="/orders"
                              className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              My Orders
                            </Link>
                          </>
                        )}
                        {user.role === "artisan" && (
                          <Link
                            to="/artisan/dashboard"
                            className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            Dashboard
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors flex items-center gap-2 border-t border-border"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="block px-4 py-2 text-sm hover:bg-muted transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Sign In
                        </Link>
                        <Link
                          to="/signup"
                          className="block px-4 py-2 text-sm hover:bg-muted transition-colors border-t border-border"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Sign Up
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link
              to="/shop"
              className="block py-3 text-foreground hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/artists"
              className="block py-3 text-foreground hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Artists
            </Link>
            <Link
              to="/exhibitions"
              className="block py-3 text-foreground hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Exhibitions
            </Link>
            <Link
              to="/about"
              className="block py-3 text-foreground hover:text-primary transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <div className="flex gap-4 pt-3 border-t border-border mt-3">
              <button
                onClick={() => {
                  setIsSearchOpen(!isSearchOpen);
                  setIsMenuOpen(false);
                }}
                className="flex-1 py-2 flex items-center justify-center gap-2 hover:bg-muted rounded-lg transition-colors"
              >
                <Search className="w-5 h-5" />
                <span>Search</span>
              </button>
              {user ? (
                <button
                  onClick={handleLogout}
                  className="flex-1 py-2 flex items-center justify-center gap-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="flex-1 py-2 flex items-center justify-center gap-2 hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="w-5 h-5" />
                  <span>Sign In</span>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Mobile Search Modal */}
        {isSearchOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-white">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-2 mb-3">
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="p-2 hover:bg-muted rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  placeholder="Search products, artisans..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  autoFocus
                />
              </div>
            </div>

            {searchQuery.trim() ? (
              <div className="overflow-y-auto p-4 space-y-4 pb-20">
                {searchResults.products.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-3">
                      Products
                    </p>
                    <div className="space-y-2">
                      {searchResults.products.map((product) => (
                        <button
                          key={product.id}
                          onClick={() =>
                            handleSearchSelect("product", product.id)
                          }
                          className="w-full text-left px-3 py-3 hover:bg-muted rounded transition-colors flex items-start gap-3"
                        >
                          <span className="text-2xl">{product.image}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">
                              {product.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {product.artisanName}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-primary whitespace-nowrap ml-2">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.artisans.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-3">
                      Artisans
                    </p>
                    <div className="space-y-2">
                      {searchResults.artisans.map((artisan) => (
                        <button
                          key={artisan.id}
                          onClick={() =>
                            handleSearchSelect("artisan", artisan.id)
                          }
                          className="w-full text-left px-3 py-3 hover:bg-muted rounded transition-colors flex items-start gap-3"
                        >
                          <span className="text-2xl">{artisan.image}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">
                              {artisan.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {artisan.craft}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.products.length === 0 &&
                  searchResults.artisans.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-sm text-muted-foreground">
                        No results found
                      </p>
                    </div>
                  )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-center">
                <Search className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  Search for products or artisans
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
