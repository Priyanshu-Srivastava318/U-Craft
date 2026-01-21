export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  region: string;
  artisanId: string;
  artisanName: string;
  rating: number;
  reviews: number;
  featured: boolean;
  createdAt: Date;
}

export interface Artisan {
  id: string;
  name: string;
  craft: string;
  region: string;
  image: string;
  bio: string;
  yearsExperience: number;
  productCount: number;
  rating: number;
  featured: boolean;
  story: string;
}

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Handcrafted Ceramic Mug",
    price: 2499,
    image: "🏺",
    category: "Home & Kitchen",
    region: "India",
    artisanId: "a1",
    artisanName: "Handcraft Studios",
    rating: 4.8,
    reviews: 156,
    featured: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Personalized Name Necklace",
    price: 3999,
    image: "💎",
    category: "Jewelry",
    region: "India",
    artisanId: "a2",
    artisanName: "Maya Designs",
    rating: 4.9,
    reviews: 234,
    featured: true,
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "3",
    name: "Custom Portrait Painting",
    price: 5999,
    image: "🖼️",
    category: "Art & Decor",
    region: "India",
    artisanId: "a3",
    artisanName: "Creative Canvas",
    rating: 4.7,
    reviews: 89,
    featured: false,
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "4",
    name: "Embroidered Cushion Cover",
    price: 1999,
    image: "🧵",
    category: "Textiles",
    region: "India",
    artisanId: "a4",
    artisanName: "Textile Dreams",
    rating: 4.6,
    reviews: 142,
    featured: false,
    createdAt: new Date("2024-01-18"),
  },
  {
    id: "5",
    name: "Wooden Engraved Box",
    price: 2799,
    image: "📦",
    category: "Home & Kitchen",
    region: "Nepal",
    artisanId: "a5",
    artisanName: "Wood Crafters Nepal",
    rating: 4.5,
    reviews: 78,
    featured: false,
    createdAt: new Date("2024-01-22"),
  },
  {
    id: "6",
    name: "Handwoven Scarf",
    price: 3499,
    image: "🧣",
    category: "Fashion",
    region: "India",
    artisanId: "a4",
    artisanName: "Textile Dreams",
    rating: 4.7,
    reviews: 201,
    featured: true,
    createdAt: new Date("2024-01-21"),
  },
  {
    id: "7",
    name: "Silver Bracelet with Stones",
    price: 4299,
    image: "💍",
    category: "Jewelry",
    region: "India",
    artisanId: "a2",
    artisanName: "Maya Designs",
    rating: 4.8,
    reviews: 167,
    featured: false,
    createdAt: new Date("2024-01-19"),
  },
  {
    id: "8",
    name: "Custom Photo Frame",
    price: 1599,
    image: "🖼️",
    category: "Home & Kitchen",
    region: "India",
    artisanId: "a3",
    artisanName: "Creative Canvas",
    rating: 4.4,
    reviews: 45,
    featured: false,
    createdAt: new Date("2024-01-17"),
  },
  {
    id: "9",
    name: "Personalized T-Shirt",
    price: 1299,
    image: "👕",
    category: "Fashion",
    region: "India",
    artisanId: "a6",
    artisanName: "Print Masters",
    rating: 4.6,
    reviews: 98,
    featured: false,
    createdAt: new Date("2024-01-16"),
  },
  {
    id: "10",
    name: "Brass Table Lamp",
    price: 6499,
    image: "💡",
    category: "Art & Decor",
    region: "India",
    artisanId: "a5",
    artisanName: "Wood Crafters Nepal",
    rating: 4.9,
    reviews: 120,
    featured: true,
    createdAt: new Date("2024-01-14"),
  },
  {
    id: "11",
    name: "Handmade Soap Set",
    price: 899,
    image: "🧼",
    category: "Beauty & Wellness",
    region: "India",
    artisanId: "a7",
    artisanName: "Natural Crafts Co",
    rating: 4.5,
    reviews: 156,
    featured: false,
    createdAt: new Date("2024-01-13"),
  },
  {
    id: "12",
    name: "Leather Wallet",
    price: 2299,
    image: "👜",
    category: "Accessories",
    region: "India",
    artisanId: "a8",
    artisanName: "Leather Works Studio",
    rating: 4.7,
    reviews: 189,
    featured: false,
    createdAt: new Date("2024-01-12"),
  },
];

export const mockArtisans: Artisan[] = [
  {
    id: "a1",
    name: "Handcraft Studios",
    craft: "Ceramic Art",
    region: "Gujarat, India",
    image: "🏺",
    bio: "Creating beautiful ceramic pieces since 2015",
    yearsExperience: 9,
    productCount: 24,
    rating: 4.8,
    featured: true,
    story:
      "I started my ceramic journey in a small studio in Ahmedabad. What began as a hobby has transformed into a thriving business. Each piece I create is a blend of traditional techniques and modern design, telling stories through clay.",
  },
  {
    id: "a2",
    name: "Maya Designs",
    craft: "Jewelry Design",
    region: "Delhi, India",
    image: "💎",
    bio: "Contemporary jewelry with traditional craftsmanship",
    yearsExperience: 12,
    productCount: 38,
    rating: 4.9,
    featured: true,
    story:
      "Drawing inspiration from Indian heritage, I create jewelry that bridges tradition and modernity. Every piece is handcrafted with precision and love.",
  },
  {
    id: "a3",
    name: "Creative Canvas",
    craft: "Digital Art & Painting",
    region: "Bangalore, India",
    image: "🖼️",
    bio: "Custom portraits and digital illustrations",
    yearsExperience: 7,
    productCount: 16,
    rating: 4.7,
    featured: true,
    story:
      "I create custom portraits that capture memories and emotions. My goal is to turn your precious moments into timeless art.",
  },
  {
    id: "a4",
    name: "Textile Dreams",
    craft: "Fabric & Weaving",
    region: "Jaipur, India",
    image: "🧵",
    bio: "Handwoven textiles with traditional patterns",
    yearsExperience: 15,
    productCount: 42,
    rating: 4.6,
    featured: true,
    story:
      "Weaving is my passion. I use natural fibers and traditional looms to create textiles that tell stories of our heritage.",
  },
  {
    id: "a5",
    name: "Wood Crafters Nepal",
    craft: "Wood Carving",
    region: "Kathmandu, Nepal",
    image: "🪵",
    bio: "Traditional Nepalese wood carving",
    yearsExperience: 20,
    productCount: 31,
    rating: 4.5,
    featured: false,
    story:
      "For two decades, I've been carving wood into beautiful functional art. Each chisel mark is a meditation on craft.",
  },
  {
    id: "a6",
    name: "Print Masters",
    craft: "Screen Printing",
    region: "Mumbai, India",
    image: "👕",
    bio: "Custom printing and apparel design",
    yearsExperience: 8,
    productCount: 19,
    rating: 4.6,
    featured: false,
    story:
      "Started in a garage, now printing dreams on fabric. We specialize in personalized apparel for every occasion.",
  },
  {
    id: "a7",
    name: "Natural Crafts Co",
    craft: "Soap & Beauty Products",
    region: "Goa, India",
    image: "🌿",
    bio: "Natural and organic handmade soaps",
    yearsExperience: 6,
    productCount: 22,
    rating: 4.5,
    featured: false,
    story:
      "Using natural ingredients and sustainable practices, I create soaps that nurture your skin and soul.",
  },
  {
    id: "a8",
    name: "Leather Works Studio",
    craft: "Leather Craft",
    region: "Lucknow, India",
    image: "👜",
    bio: "Premium handcrafted leather products",
    yearsExperience: 11,
    productCount: 27,
    rating: 4.7,
    featured: false,
    story:
      "Leather is my canvas. I create pieces that age gracefully, improving with time and use.",
  },
];

export const categories = [
  "All",
  "Home & Kitchen",
  "Jewelry",
  "Art & Decor",
  "Fashion",
  "Accessories",
  "Textiles",
  "Beauty & Wellness",
];

export const regions = [
  "All",
  "India",
  "Nepal",
  "Sri Lanka",
  "Bangladesh",
  "Pakistan",
];

export const crafts = [
  "All Crafts",
  "Ceramic Art",
  "Jewelry Design",
  "Digital Art & Painting",
  "Fabric & Weaving",
  "Wood Carving",
  "Screen Printing",
  "Soap & Beauty Products",
  "Leather Craft",
];
