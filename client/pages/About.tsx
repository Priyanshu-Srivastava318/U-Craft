import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Heart,
  Zap,
  Users,
  TrendingUp,
  Target,
  Lightbulb,
  Globe,
  Handshake,
  Mail,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  const impactStats = [
    { number: "2,500+", label: "Artisans Empowered", icon: Users },
    { number: "15,000+", label: "Products Listed", icon: TrendingUp },
    { number: "50,000+", label: "Happy Customers", icon: Heart },
    { number: "$2.5M+", label: "Income Generated", icon: Zap },
  ];

  const challenges = [
    {
      title: "Unemployment",
      description:
        "Many skilled artisans struggle to find stable income opportunities",
      icon: Users,
    },
    {
      title: "Limited Opportunities",
      description: "Local artists lack access to global markets and platforms",
      icon: Globe,
    },
    {
      title: "Insufficient Resources",
      description:
        "Artisans often lack capital, tools, and infrastructure support",
      icon: Lightbulb,
    },
    {
      title: "Inconsistent Income",
      description: "Lack of steady customer base leads to irregular earnings",
      icon: TrendingUp,
    },
  ];

  const solutions = [
    {
      title: "Direct Market Access",
      description:
        "Connect artisans directly with global customers, eliminating middlemen",
    },
    {
      title: "Fair Compensation",
      description:
        "Artisans receive 70% of the selling price, ensuring sustainable income",
    },
    {
      title: "Global Platform",
      description: "Showcase work to millions of potential customers worldwide",
    },
    {
      title: "Community Support",
      description:
        "Access to resources, training, and mentorship from experienced creators",
    },
  ];

  const values = [
    {
      title: "Artisan First",
      description:
        "We prioritize the needs and growth of our creative community",
      icon: Heart,
    },
    {
      title: "Quality Craft",
      description: "Every product tells a story of skill, dedication, and love",
      icon: Lightbulb,
    },
    {
      title: "Sustainability",
      description:
        "Supporting sustainable livelihoods for artisans and their families",
      icon: Globe,
    },
    {
      title: "Connection",
      description:
        "Building meaningful relationships between creators and customers",
      icon: Handshake,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-secondary text-white py-16 md:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Empowering Artisans, Celebrating Craftsmanship
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
              U-Craft is redefining how the world discovers, appreciates, and
              celebrates handmade art and personalized gifts.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Mission */}
              <div className="bg-white border border-border rounded-xl p-8 md:p-10">
                <Target className="w-12 h-12 text-primary mb-4" />
                <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To create an innovative online marketplace that empowers local
                  skilled artisans by providing them with access to a global
                  audience, enabling them to transform their creativity into a
                  sustainable source of income while offering customers unique,
                  personalized, and meaningful gifts.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-white border border-border rounded-xl p-8 md:p-10">
                <Lightbulb className="w-12 h-12 text-secondary mb-4" />
                <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A world where artisanal talent is celebrated and valued, where
                  every creator has the opportunity to build a thriving
                  sustainable career, and where every gift given carries the
                  story, skill, and heart of its maker.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Our Impact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {impactStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 text-center border border-border hover:shadow-lg transition-shadow"
                  >
                    <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.number}
                    </div>
                    <p className="text-muted-foreground font-semibold">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Challenges & Solutions */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            {/* Challenges */}
            <div className="mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Challenges We Address
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                Artisans and customers face distinct challenges that U-Craft
                solves
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {challenges.map((challenge, index) => {
                  const Icon = challenge.icon;
                  return (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-red-50 to-red-50/50 border border-red-200 rounded-xl p-6"
                    >
                      <Icon className="w-10 h-10 text-red-500 mb-4" />
                      <h3 className="text-lg font-bold mb-2">
                        {challenge.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {challenge.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                How We Solve It
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                U-Craft provides comprehensive solutions for both artisans and
                customers
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {solutions.map((solution, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-green-50 to-green-50/50 border border-green-200 rounded-xl p-6"
                  >
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold mb-4">
                      ✓
                    </div>
                    <h3 className="text-lg font-bold mb-2">{solution.title}</h3>
                    <p className="text-muted-foreground">
                      {solution.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-8 border border-border hover:shadow-lg transition-shadow"
                  >
                    <Icon className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Founder Story */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
                The U-Craft Story
              </h2>

              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12 border border-primary/20">
                <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                  U-Craft was born from a simple observation: the world is full
                  of incredibly talented artisans whose work deserves to be
                  celebrated, yet many struggle to find stable income and global
                  reach. Meanwhile, customers search endlessly for unique,
                  personalized gifts that carry meaning and soul.
                </p>

                <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                  Our founder, inspired by encounters with craftspeople across
                  South Asia, realized there was a massive gap: artisans needed
                  a platform that honored their craft and paid them fairly, and
                  customers needed a place where every purchase supported a real
                  creator's dream.
                </p>

                <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                  Thus, U-Craft was created—not as just another marketplace, but
                  as a movement to celebrate artisanal talent, foster direct
                  relationships between makers and buyers, and prove that
                  commerce can be a force for good in the world.
                </p>

                <p className="text-lg leading-relaxed text-muted-foreground">
                  Today, U-Craft stands as a thriving ecosystem where creativity
                  meets commerce, where every transaction is a celebration of
                  human skill and ingenuity, and where the line between
                  purchasing and patronage is beautifully blurred.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Meet the Founder
            </h2>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {/* Founder Image */}
                <div className="md:col-span-1 flex justify-center">
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border-4 border-primary/10">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2Ff1f2faff18364c798bb0d85d7f0dc847%2Fe8e2cd823c664d1b8cbabfd485afd124?format=webp&width=800"
                      alt="Priyanshu Srivastava - Founder of U-Craft"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Founder Info */}
                <div className="md:col-span-2">
                  <h3 className="text-3xl md:text-4xl font-bold mb-2">
                    Priyanshu Srivastava
                  </h3>
                  <p className="text-xl text-primary font-semibold mb-6">
                    Full Stack Developer & Founder
                  </p>

                  <div className="space-y-4 mb-8">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Priyanshu is a passionate full-stack developer and social
                      entrepreneur who envisioned a world where artisanal talent
                      is celebrated and fairly compensated. With a deep
                      understanding of both technology and human creativity, he
                      founded U-Craft to bridge the gap between talented
                      artisans and the global market.
                    </p>

                    <p className="text-lg text-muted-foreground leading-relaxed">
                      His mission is to leverage technology to create a more
                      equitable marketplace where craftsmanship is honored,
                      artisans thrive, and customers find meaningful,
                      personalized connections with creators from around the
                      world.
                    </p>
                  </div>

                  {/* Contact Information */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                      <a
                        href="mailto:priyanshusrivastava318@gmail.com"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        priyanshusrivastava318@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                      <a
                        href="tel:+917006193940"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +91 700-619-3940
                      </a>
                    </div>
                  </div>

                  <div className="mt-8">
                    <p className="text-sm text-muted-foreground italic">
                      "Every artisan deserves a platform. Every craft deserves
                      respect. Every customer deserves authenticity. That's
                      U-Craft."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join the Movement
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-12 leading-relaxed">
              Whether you're a talented artisan ready to reach the world, or a
              customer searching for something truly special, U-Craft is your
              home.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                Explore Products
              </Link>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Become an Artisan
              </button>
              <Link
                to="/artists"
                className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Meet Our Artisans
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
