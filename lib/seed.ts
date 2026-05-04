import { connectToDatabase } from "@/lib/mongodb";

const sampleProducts = [
  // Electronics (existing)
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
  // Books
  {
    id: "prod_05",
    name: "The Great Gatsby",
    price: 599,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80",
    description: "A classic novel by F. Scott Fitzgerald about the American Dream.",
    rating: 4.4,
    category: "Books",
    subcategory: "Fiction",
  },
  {
    id: "prod_06",
    name: "Sapiens: A Brief History of Humankind",
    price: 899,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80",
    description: "An insightful book on the history of humanity by Yuval Noah Harari.",
    rating: 4.7,
    category: "Books",
    subcategory: "Non-Fiction",
  },
  // Clothing - Women
  {
    id: "prod_07",
    name: "Elegant Summer Dress",
    price: 2999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80",
    description: "Light and flowy summer dress perfect for any occasion.",
    rating: 4.3,
    category: "Clothing",
    subcategory: "Women",
  },
  {
    id: "prod_08",
    name: "Women's Casual Blouse",
    price: 1499,
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
    description: "Comfortable and stylish blouse for everyday wear.",
    rating: 4.5,
    category: "Clothing",
    subcategory: "Women",
  },
  // Clothing - Men
  {
    id: "prod_09",
    name: "Men's Formal Shirt",
    price: 1999,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    description: "Classic formal shirt for professional settings.",
    rating: 4.2,
    category: "Clothing",
    subcategory: "Men",
  },
  {
    id: "prod_10",
    name: "Men's Denim Jeans",
    price: 3499,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    description: "Durable and stylish denim jeans for men.",
    rating: 4.6,
    category: "Clothing",
    subcategory: "Men",
  },
  // Clothing - Kids
  {
    id: "prod_11",
    name: "Kids' Play Dress",
    price: 1299,
    image: "https://images.unsplash.com/photo-1503944168849-c1246463e59f?auto=format&fit=crop&w=900&q=80",
    description: "Fun and colorful dress for kids' playtime.",
    rating: 4.4,
    category: "Clothing",
    subcategory: "Kids",
  },
  {
    id: "prod_12",
    name: "Boys' T-Shirt",
    price: 799,
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=80",
    description: "Comfortable cotton t-shirt for boys.",
    rating: 4.3,
    category: "Clothing",
    subcategory: "Kids",
  },
  // Accessories - Earrings
  {
    id: "prod_13",
    name: "Gold Hoop Earrings",
    price: 2499,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
    description: "Elegant gold hoop earrings for women.",
    rating: 4.8,
    category: "Jewelry",
    subcategory: "Earrings",
  },
  {
    id: "prod_14",
    name: "Silver Stud Earrings",
    price: 999,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
    description: "Simple and stylish silver stud earrings.",
    rating: 4.5,
    category: "Jewelry",
    subcategory: "Earrings",
  },
  {
    id: "prod_15",
    name: "Crystal Drop Necklace",
    price: 3299,
    image: "https://images.unsplash.com/photo-1518733057094-95b5315978fd?auto=format&fit=crop&w=900&q=80",
    description: "Sparkling necklace with crystal accents for evening wear.",
    rating: 4.7,
    category: "Jewelry",
    subcategory: "Necklaces",
  },
  {
    id: "prod_16",
    name: "Festive Embroidered Kurta",
    price: 2199,
    image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd55?auto=format&fit=crop&w=900&q=80",
    description: "Traditional kurta with rich embroidery for festival style.",
    rating: 4.6,
    category: "Clothing",
    subcategory: "Men",
  },
  {
    id: "prod_17",
    name: "Girls' Party Dress",
    price: 1599,
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    description: "Colorful party dress for girls with fun prints.",
    rating: 4.4,
    category: "Clothing",
    subcategory: "Kids",
  },
  {
    id: "prod_18",
    name: "Mystery Thriller Novel",
    price: 699,
    image: "https://images.unsplash.com/photo-1496104679561-38d7f0f6bb90?auto=format&fit=crop&w=900&q=80",
    description: "A gripping mystery thriller perfect for late-night reading.",
    rating: 4.5,
    category: "Books",
    subcategory: "Fiction",
  },
  {
    id: "prod_19",
    name: "Romantic Bestseller",
    price: 549,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
    description: "A heartwarming romance novel loved by readers everywhere.",
    rating: 4.6,
    category: "Books",
    subcategory: "Romance",
  },
  // More categories as needed
];

export async function seedProducts() {
  const client = await connectToDatabase();
  const db = client.db();
  const productsCollection = db.collection("products");

  // Clear existing products
  await productsCollection.deleteMany({});

  // Insert sample products
  await productsCollection.insertMany(sampleProducts);

  console.log("Products seeded successfully");
}
