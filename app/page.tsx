import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";

export const dynamic = 'force-dynamic';

async function getProducts() {
  const res = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json() as Promise<Product[]>;
}

export default async function HomePage() {
  const products = await getProducts();
  const categories = [...new Set(products.map((p) => p.category))];
  const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
  const trending = products.filter((product) => product.rating >= 4.6).slice(0, 4);

  const heroCategories = [
    { name: "Books", subtitle: "Novels & Bestsellers", href: "/category/books" },
    { name: "Clothing", subtitle: "Women, Men & Kids", href: "/category/clothing" },
    { name: "Jewelry", subtitle: "Earrings & Necklaces", href: "/category/jewelry" },
    { name: "Electronics", subtitle: "Gadgets & Gear", href: "/category/electronics" },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <section className="container py-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">Discover your next favorite buy</span>
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight">Shop books, fashion, jewelry, and top deals — all in one place.</h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600">Shop the latest collections, explore trending products, add to cart instantly, and checkout securely with Stripe. Designed for fast browsing and high-conversion ecommerce.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#top-picks" className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">See top picks</a>
              <Link href="/checkout" className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">Go to checkout</Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-900/5">
            <div className="space-y-5">
              <div className="rounded-3xl bg-brand-50 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Quick offers</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-900">Flat 10% off on first purchase</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">Create an account and save on your first order — shopping has never been faster.</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200/80 bg-white p-5">
                  <p className="text-sm text-slate-500">Secure shopping</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">Stripe payments</p>
                </div>
                <div className="rounded-3xl border border-slate-200/80 bg-white p-5">
                  <p className="text-sm text-slate-500">Curated categories</p>
                  <p className="mt-3 text-lg font-semibold text-slate-900">Shop by style</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="container space-y-8 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Featured collections</p>
            <h2 className="text-3xl font-semibold text-slate-900">Shop by category</h2>
          </div>
          <Link href="/category/books" className="text-sm font-semibold text-brand-600 hover:text-brand-700">View all categories →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {heroCategories.map((section) => (
            <Link key={section.name} href={section.href} className="group rounded-[2rem] border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-700">{section.name}</p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">{section.subtitle}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">Explore curated deals and popular picks from {section.name.toLowerCase()}.</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">Shop {section.name.toLowerCase()} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="top-picks" className="container space-y-8 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Trending now</p>
            <h2 className="text-3xl font-semibold text-slate-900">Hot products shoppers love</h2>
          </div>
          <Link href="/category/clothing" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Explore more →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {trending.length ? trending.map((product) => (
            <ProductCard key={product.id} product={product} />
          )) : (
            <p className="text-slate-600">No trending products available right now.</p>
          )}
        </div>
      </section>

      <section className="container space-y-8 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Best Sellers</p>
            <h2 className="text-3xl font-semibold text-slate-900">Top rated picks</h2>
          </div>
          <Link href="/category/jewelry" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Shop jewelry →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {topRated.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container space-y-10 py-10">
        {categories.map((category) => {
          const categoryProducts = products.filter((p) => p.category === category);
          return (
            <div key={category} className="space-y-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-brand-700">{category}</p>
                  <h2 className="text-3xl font-semibold text-slate-900">{category} collection</h2>
                </div>
                <p className="max-w-2xl text-sm leading-6 text-slate-600">Browse the best {category.toLowerCase()} products, updated for style and quality.</p>
              </div>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {categoryProducts.slice(0, 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              {categoryProducts.length > 4 && (
                <div className="text-center">
                  <Link href={`/category/${category.toLowerCase()}`} className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">View all {category}</Link>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <Footer />
    </main>
  );
}
