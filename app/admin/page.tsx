import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Product } from "@/types";

export const dynamic = 'force-dynamic';

async function getProducts() {
  const res = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json() as Promise<Product[]>;
}

export default async function AdminPage() {
  const products = await getProducts();
  const categories = [...new Set(products.map((product) => product.category))];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <section className="container py-10">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.9fr] lg:items-start">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-900/5">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Admin Dashboard</p>
              <h1 className="mt-3 text-4xl font-semibold text-slate-900">Product Listing</h1>
              <p className="mt-4 text-slate-600">View and manage all products currently stored in the shop. Use this panel to verify product details, pricing, and category distribution.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl bg-brand-50 p-5">
                  <p className="text-sm text-slate-500">Total products</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{products.length}</p>
                </div>
                <div className="rounded-3xl bg-brand-50 p-5">
                  <p className="text-sm text-slate-500">Categories</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{categories.length}</p>
                </div>
                <div className="rounded-3xl bg-brand-50 p-5">
                  <p className="text-sm text-slate-500">Top product rating</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{Math.max(...products.map((product) => product.rating), 0).toFixed(1)}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-900/5">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Quick actions</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-200 p-5">
                <p className="text-sm text-slate-500">Seed demo data</p>
                <a href="/api/seed" className="mt-4 inline-flex rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">Seed products</a>
              </div>
              <div className="rounded-3xl border border-slate-200 p-5">
                <p className="text-sm text-slate-500">View site</p>
                <a href="/" className="mt-4 inline-flex rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100">Open homepage</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-700">Product</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Category</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Subcategory</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Price</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Rating</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-slate-200 hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="h-16 w-16 rounded-3xl object-cover" />
                      <div>
                        <p className="font-semibold text-slate-900">{product.name}</p>
                        <p className="text-sm text-slate-500 line-clamp-1">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-700">{product.category}</td>
                  <td className="px-6 py-4 text-slate-700">{product.subcategory ?? "—"}</td>
                  <td className="px-6 py-4 text-slate-700">₹{product.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-slate-700">⭐ {product.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Footer />
    </main>
  );
}
