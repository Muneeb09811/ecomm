export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  isNew?: boolean;
  isTrending?: boolean;
  isSale?: boolean;
  vendor: string;
}

export const CATEGORIES = [
  "Neural Hardware",
  "Stealth Wear",
  "Smart Habitats",
  "Bio-Systems",
  "Kinetics",
  "Cryptic Assets",
  "Virtual Reality",
  "Limited Prints"
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "CyberWatch Elite Pro v2",
    description: "Next-gen holographic display smartwatch with neural-link sync and 14-day battery.",
    price: 349.99,
    originalPrice: 449.99,
    image: "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800",
    category: "Neural Hardware",
    rating: 4.9,
    reviewsCount: 1540,
    stock: 45,
    isTrending: true,
    isSale: true,
    vendor: "Aura Labs"
  },
  {
    id: "2",
    name: "Neural Audio Pods Crystal",
    description: "Immersive spatial audio with adaptive transparency and diamond-coated drivers.",
    price: 229.00,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=800",
    category: "Neural Hardware",
    rating: 4.9,
    reviewsCount: 920,
    stock: 80,
    isNew: true,
    vendor: "Sonic AI"
  },
  {
    id: "3",
    name: "Vector Stealth Jacket",
    description: "Techwear inspired waterproof shell with integrated fiber-optic safety weave.",
    price: 180.00,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800",
    category: "Stealth Wear",
    rating: 4.8,
    reviewsCount: 560,
    stock: 25,
    isTrending: true,
    vendor: "Nova Threads"
  },
  {
    id: "4",
    name: "Titanium Mechanical Matrix",
    description: "Aerospace-grade chassis with swappable optical switches and zero-latency.",
    price: 159.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1595044426077-d36d9047604d?auto=format&fit=crop&q=80&w=800",
    category: "Neural Hardware",
    rating: 4.7,
    reviewsCount: 2100,
    stock: 12,
    isSale: true,
    vendor: "Steel Series AI"
  },
  {
    id: "5",
    name: "Architectural Beam Lamp",
    description: "Gesture controlled lighting with customizable spectrum for deep focus work.",
    price: 95.00,
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800",
    category: "Smart Habitats",
    rating: 4.6,
    reviewsCount: 310,
    stock: 50,
    vendor: "Lumia Design"
  },
  {
    id: "6",
    name: "Pulse Runner One",
    description: "Algorithmic cushioning sneakers engineered for maximum kinetic energy return.",
    price: 145.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    category: "Kinetics",
    rating: 4.9,
    reviewsCount: 840,
    stock: 60,
    isNew: true,
    vendor: "Velocity"
  }
];
