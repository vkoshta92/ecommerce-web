"use client";

import { Product } from "@/types";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    const saved = window.localStorage.getItem("shop_cart");
    const cart = saved ? JSON.parse(saved) : [];
    const existing = cart.find((item: { product: Product }) => item.product.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ product, quantity: 1 });
    }
    window.localStorage.setItem("shop_cart", JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      className="inline-flex items-center justify-center rounded-3xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
