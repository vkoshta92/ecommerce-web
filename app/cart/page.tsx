"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartItem } from "@/types";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = window.localStorage.getItem("shop_cart");
    setCart(saved ? JSON.parse(saved) : []);
  }, []);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const updateQuantity = (id: string, value: number) => {
    const next = cart
      .map((item) => (item.product.id === id ? { ...item, quantity: Math.max(1, item.quantity + value) } : item))
      .filter((item) => item.quantity > 0);
    setCart(next);
    window.localStorage.setItem("shop_cart", JSON.stringify(next));
  };

  const removeItem = (id: string) => {
    const next = cart.filter((item) => item.product.id !== id);
    setCart(next);
    window.localStorage.setItem("shop_cart", JSON.stringify(next));
  };

  if (!cart.length) {
    return (
      <main className="min-h-screen">
        <Header />
        <section className="container py-20 text-center">
          <h1 className="text-4xl font-semibold text-slate-900">Your cart is empty</h1>
          <p className="mt-4 text-slate-600">Add a few items from the store to start shopping.</p>
          <Link href="/" className="mt-8 inline-flex rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700">Continue shopping</Link>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Header />
      <section className="container py-10">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5">
              <h2 className="text-2xl font-semibold text-slate-900">Shopping cart</h2>
              <p className="mt-2 text-sm text-slate-600">Manage your items, adjust quantities, and choose checkout.</p>
            </div>
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="card grid gap-4 p-6 md:grid-cols-[1fr_0.8fr]">
                  <div className="flex items-center gap-4">
                    <img src={item.product.image} alt={item.product.name} className="h-28 w-28 rounded-3xl object-cover" />
                    <div>
                      <p className="font-semibold text-slate-900">{item.product.name}</p>
                      <p className="mt-1 text-sm text-slate-600">₹{item.product.price.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between gap-3 rounded-3xl bg-slate-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm text-slate-800">
                        <button type="button" onClick={() => updateQuantity(item.product.id, -1)} className="text-brand-700">-</button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.product.id, 1)} className="text-brand-700">+</button>
                      </div>
                      <button type="button" onClick={() => removeItem(item.product.id)} className="text-sm text-slate-500 hover:text-slate-900">Remove</button>
                    </div>
                    <p className="text-right text-sm text-slate-600">Total: ₹{(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="space-y-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5">
            <h3 className="text-xl font-semibold text-slate-900">Order summary</h3>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between"><span>Items</span><span>{cart.length}</span></div>
              <div className="flex items-center justify-between"><span>Estimated shipping</span><span>Free</span></div>
              <div className="flex items-center justify-between"><span>Discount</span><span>₹0</span></div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-lg font-semibold text-slate-900">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <Link href="/checkout" className="inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">Proceed to checkout</Link>
          </aside>
        </div>
      </section>
      <Footer />
    </main>
  );
}
