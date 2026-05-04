import { Product } from "@/types";

export const productCatalog: Product[] = [
  {
    id: "prod_01",
    name: "DTack UltraSmart 14",
    price: 49999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    description: "Sleek performance laptop with 16GB RAM, 512GB SSD, and vibrant display.",
    rating: 4.8,
    category: "Electronics",
  },
  {
    id: "prod_02",
    name: "AeroRunning Shoes",
    price: 2499,
    image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=900&q=80",
    description: "Lightweight running shoes engineered for comfort and speed.",
    rating: 4.5,
    category: "Footwear",
  },
  {
    id: "prod_03",
    name: "MaxComfort Sofa Set",
    price: 32999,
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80",
    description: "Modern living room sofa set with premium upholstery and strong frame.",
    rating: 4.7,
    category: "Home",
  },
  {
    id: "prod_04",
    name: "SmartFit Watch",
    price: 7999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description: "Track workouts, heart rate, and notifications with a crisp AMOLED display.",
    rating: 4.6,
    category: "Wearables",
  },
];

export function findProduct(id: string) {
  return productCatalog.find((item) => item.id === id);
}
