export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  rating: number;
  category: string;
  subcategory?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
