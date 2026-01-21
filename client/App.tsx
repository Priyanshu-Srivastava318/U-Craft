import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Shop from "./pages/Shop";
import Artists from "./pages/Artists";
import Exhibitions from "./pages/Exhibitions";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ArtisanOnboarding from "./pages/ArtisanOnboarding";
import ArtisanDashboard from "./pages/ArtisanDashboard";
import CreateProduct from "./pages/CreateProduct";
import CreateExhibition from "./pages/CreateExhibition";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import CustomerProfile from "./pages/CustomerProfile";
import OrderSuccess from "./pages/OrderSuccess";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/exhibitions" element={<Exhibitions />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/artisan/onboarding" element={<ArtisanOnboarding />} />
            <Route path="/artisan/dashboard" element={<ArtisanDashboard />} />
            <Route
              path="/artisan/products/create"
              element={<CreateProduct />}
            />
            <Route
              path="/artisan/products/:id/edit"
              element={<CreateProduct />}
            />
            <Route
              path="/exhibitions/create"
              element={<CreateExhibition />}
            />
            <Route
              path="/exhibitions/:id/edit"
              element={<CreateExhibition />}
            />
            <Route path="/cart" element={<Cart />} />
            <Route path="/profile" element={<CustomerProfile />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:orderId" element={<OrderSuccess />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
