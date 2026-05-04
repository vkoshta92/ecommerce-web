"use client";

import { signIn } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartItem } from "@/types";

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("shop_cart");
    setCart(saved ? JSON.parse(saved) : []);
  }, []);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const handleCheckout = async () => {
    if (!cart.length) return;
    setLoading(true);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart }),
    });

    const body = await response.json();
    if (body.url) {
      window.location.href = body.url;
      return;
    }

    if (body.error === "AUTH_REQUIRED") {
      setMessage("Please login first to continue to payment.");
      signIn();
    } else {
      setMessage(body.error || "Unable to start checkout.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen">
      <Header />
      <section className="container py-10">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5">
              <h2 className="text-2xl font-semibold text-slate-900">Checkout</h2>
              <p className="mt-2 text-sm text-slate-600">Complete your order securely with Stripe.</p>
            </div>
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="card flex items-center gap-4 p-5">
                  <img src={item.product.image} alt={item.product.name} className="h-24 w-24 rounded-3xl object-cover" />
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{item.product.name}</p>
                    <p className="text-sm text-slate-600">Quantity: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-slate-900">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-900/5">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Order summary</p>
            <div className="mt-6 space-y-3 text-slate-600">
              <div className="flex items-center justify-between text-sm"><span>Subtotal</span><span>₹{total.toLocaleString()}</span></div>
              <div className="flex items-center justify-between text-sm"><span>Shipping</span><span>Free</span></div>
              <div className="flex items-center justify-between text-sm"><span>Tax</span><span>Calculated at checkout</span></div>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-5 text-lg font-semibold text-slate-900">
              Total ₹{total.toLocaleString()}
            </div>
            {message ? <p className="mt-4 text-sm text-red-600">{message}</p> : null}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={loading || !cart.length}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading ? "Redirecting..." : "Pay with Stripe"}
            </button>
          </aside>
        </div>
      </section>
      <Footer />
    </main>
  );
}
