// src/data/products.js
// Mock product catalog. Replace with an API call when you connect a backend.

const products = [
  {
    id: 1,
    title: "Aurora Wireless Headphones",
    category: "Electronics",
    price: 89.99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    description:
      "Immersive over-ear wireless headphones with active noise cancellation, 30-hour battery life, and plush memory-foam ear cushions for all-day comfort.",
    featured: true,
  },
  {
    id: 2,
    title: "Lumen Smart Watch",
    category: "Electronics",
    price: 149.0,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    description:
      "Track your fitness, sleep, and notifications with this sleek AMOLED smartwatch. Water-resistant up to 50m with a 7-day battery life.",
    featured: true,
  },
  {
    id: 3,
    title: "Drift Canvas Backpack",
    category: "Accessories",
    price: 64.5,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    description:
      "A rugged, water-resistant canvas backpack with a padded 15-inch laptop sleeve, anti-theft pocket, and ergonomic straps.",
    featured: true,
  },
  {
    id: 4,
    title: "Solace Ceramic Mug Set",
    category: "Home",
    price: 24.99,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=600&q=80",
    description:
      "A set of two hand-glazed ceramic mugs, microwave and dishwasher safe, perfect for your morning coffee ritual.",
    featured: false,
  },
  {
    id: 5,
    title: "Pulse Running Shoes",
    category: "Footwear",
    price: 112.0,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    description:
      "Lightweight performance running shoes with responsive cushioning and a breathable knit upper for everyday training.",
    featured: true,
  },
  {
    id: 6,
    title: "Nimbus Desk Lamp",
    category: "Home",
    price: 38.0,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    description:
      "A minimalist LED desk lamp with three brightness levels and adjustable color temperature, perfect for late-night study sessions.",
    featured: false,
  },
  {
    id: 7,
    title: "Voyage Leather Wallet",
    category: "Accessories",
    price: 45.0,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
    description:
      "A slim, full-grain leather bifold wallet with RFID-blocking lining and six card slots.",
    featured: false,
  },
  {
    id: 8,
    title: "Cascade Yoga Mat",
    category: "Fitness",
    price: 32.99,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80",
    description:
      "Extra-thick, non-slip yoga mat made from eco-friendly TPE material, with a carrying strap included.",
    featured: true,
  },
  {
    id: 9,
    title: "Echo Bluetooth Speaker",
    category: "Electronics",
    price: 59.99,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    description:
      "A compact, splash-proof Bluetooth speaker with 12 hours of playtime and surprisingly punchy bass.",
    featured: false,
  },
];

export const categories = ["All", ...new Set(products.map((p) => p.category))];

export default products;
