"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiShoppingCart, FiUser } from "react-icons/fi";

export default function Header() {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const saved = window.localStorage.getItem("shop_cart");
    if (saved) {
      const items = JSON.parse(saved);
      setCartCount(items.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0));
    }
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="container flex items-center justify-between gap-6 py-5">
        <Link href="/" className="flex items-center gap-3 text-brand-700">
          <div className="rounded-2xl bg-brand-100 p-3 text-2xl">DT</div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em]">DTack</p>
            <p className="text-lg font-semibold">Ecommerce</p>
          </div>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-medium text-slate-700">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <Link href="/admin" className="hover:text-brand-600">Admin</Link>
          <div className="relative group">
            <button className="hover:text-brand-600">Categories ▼</button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <Link href="/category/books" className="block px-4 py-2 hover:bg-slate-50">Books</Link>
              <Link href="/category/clothing" className="block px-4 py-2 hover:bg-slate-50">Clothing</Link>
              <Link href="/category/jewelry" className="block px-4 py-2 hover:bg-slate-50">Jewelry</Link>
              <Link href="/category/electronics" className="block px-4 py-2 hover:bg-slate-50">Electronics</Link>
              <Link href="/category/footwear" className="block px-4 py-2 hover:bg-slate-50">Footwear</Link>
              <Link href="/category/home" className="block px-4 py-2 hover:bg-slate-50">Home</Link>
              <Link href="/category/wearables" className="block px-4 py-2 hover:bg-slate-50">Wearables</Link>
            </div>
          </div>
          <Link href="/cart" className="hover:text-brand-600">Cart ({cartCount})</Link>
          <Link href="/checkout" className="rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-brand-700 hover:bg-brand-100">Checkout</Link>
          <Link href="/login" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-900 hover:bg-slate-100">
            <FiUser /> Account
          </Link>
        </nav>
      </div>
    </header>
  );
}
