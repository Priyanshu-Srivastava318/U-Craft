import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Sparkles,
  Palette,
  Users,
  Gift,
  Search,
  Zap,
  Heart,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  const features = [
    {
      icon: Palette,
      title: "Product Customization",
      description:
        "Personalize items like mugs, t-shirts, and photo frames with names, messages, or images.",
    },
    {
      icon: Users,
      title: "Artisan Profiles",
      description:
        "Connect with talented creators showcasing their work, background, and creative process.",
    },
    {
      icon: Sparkles,
      title: "Virtual Exhibitions",
      description:
        "Explore immersive interactive exhibitions where artists showcase their creations.",
    },
    {
      icon: Search,
      title: "Smart Discovery",
      description:
        "Find unique items through powerful search and filters by categories, themes, and artist styles.",
    },
  ];

  const artisans = [
    {
      name: "Maya Designs",
      specialty: "Custom Jewelry",
      image: "🎨",
      verified: true,
    },
    {
      name: "Handcraft Studios",
      specialty: "Ceramic Art",
      image: "🏺",
      verified: true,
    },
    {
      name: "Creative Canvas",
      specialty: "Digital Art",
      image: "🖼️",
      verified: true,
    },
    {
      name: "Textile Dreams",
      specialty: "Fabric & Prints",
      image: "🧵",
      verified: true,
    },
  ];

  const collections = [
    {
      name: "Birthday Treasures",
      items: 128,
      color: "from-pink-500 to-rose-500",
    },
    {
      name: "Anniversary Gifts",
      items: 95,
      color: "from-red-500 to-orange-500",
    },
    {
      name: "Wedding Collection",
      items: 156,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Festival Specials",
      items: 203,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center animate-fade-up">
              <div className="inline-block mb-4 px-4 py-1 bg-primary/10 rounded-full">
                <span className="text-primary font-semibold text-sm">
                  ✨ Welcome to the Art Revolution
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                Discover{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Unique Handmade Art
                </span>{" "}
                & Personalized Gifts
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                U-Craft is an immersive online marketplace where creativity
                meets commerce. Celebrate artisanal talent, connect with local
                skilled artists, and discover one-of-a-kind treasures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/shop"
                  className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                >
                  Start Exploring
                </Link>
                <Link
                  to="/artists"
                  className="px-8 py-4 bg-white border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
                >
                  Meet the Artists
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 md:py-16 bg-white border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  2,500+
                </div>
                <p className="text-muted-foreground">Artisans</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">
                  15,000+
                </div>
                <p className="text-muted-foreground">Products</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  50,000+
                </div>
                <p className="text-muted-foreground">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  98%
                </div>
                <p className="text-muted-foreground">Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Choose U-Craft?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Experience a marketplace designed for artists and art lovers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="p-8 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-white hover:bg-gradient-to-br hover:from-primary/5 hover:to-transparent"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Collections Section */}
        <section className="py-20 md:py-28 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Explore by Occasion
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Find the perfect personalized gift for every moment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {collections.map((collection, index) => (
                <Link key={index} to="/shop" className="group cursor-pointer">
                  <div
                    className={`h-48 rounded-xl bg-gradient-to-br ${collection.color} p-6 flex flex-col justify-between text-white hover:shadow-xl transition-shadow duration-300`}
                  >
                    <div>
                      <h3 className="text-2xl font-bold mb-2">
                        {collection.name}
                      </h3>
                      <p className="text-white/80">{collection.items} items</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold opacity-80">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Artisans Section */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Featured Artisans
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Meet the talented creators behind your favorite pieces
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {artisans.map((artisan, index) => (
                <Link key={index} to="/artists" className="group">
                  <div className="bg-white border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
                      {artisan.image}
                    </div>
                    <h3 className="text-lg font-bold mb-1">{artisan.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {artisan.specialty}
                    </p>
                    <div className="flex items-center gap-1 text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center">
              <Link
                to="/artists"
                className="inline-block px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                View All Artists
              </Link>
            </div>
          </div>
        </section>

        {/* Problem & Solution Section */}
        <section className="py-20 md:py-28 bg-gradient-to-r from-foreground to-foreground/95 text-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Empowering Artists, Creating Magic
                </h2>
                <p className="text-lg opacity-90 mb-6 leading-relaxed">
                  Many talented artists struggle with limited opportunities,
                  inconsistent income, and insufficient resources to share their
                  work. Meanwhile, gift-seekers hunt for unique, personalized
                  items that truly reflect the person they're honoring.
                </p>
                <p className="text-lg opacity-90 mb-6 leading-relaxed">
                  U-Craft bridges this gap by creating a thriving platform where
                  artisans can transform their creativity into sustainable
                  income, while customers discover meaningful, one-of-a-kind
                  gifts.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  {[
                    "Fair Artist Compensation",
                    "Global Reach",
                    "Sustainable Growth",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2"
                    >
                      <Zap className="w-4 h-4 text-secondary" />
                      <span className="text-sm font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, label: "Community First" },
                  { icon: Heart, label: "Quality Crafted" },
                  { icon: TrendingUp, label: "Growing Fast" },
                  { icon: Gift, label: "Perfect Gifting" },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="bg-white/10 rounded-xl p-6 border border-white/20"
                    >
                      <Icon className="w-8 h-8 mb-3" />
                      <p className="font-semibold text-sm">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Virtual Exhibitions CTA */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20 rounded-2xl p-8 md:p-16 text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Explore Virtual Art Exhibitions
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Discover immersive interactive exhibitions where artists
                showcase their creations. A truly immersive format to connect
                with art like never before.
              </p>
              <Link
                to="/exhibitions"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                View Exhibitions
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 md:py-28 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Discover Magic?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of customers finding unique, handmade gifts and
              thousands of artisans building thriving creative careers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                Shop Now
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 bg-white border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
