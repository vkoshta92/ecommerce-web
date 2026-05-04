import AddToCartButton from "@/components/AddToCartButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Product } from "@/types";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

type Props = {
  params: { id: string };
};

async function getProduct(id: string) {
  const res = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products?id=${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json() as Promise<Product | null>;
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.id);
  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <Header />
      <section className="container py-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5">
            <img src={product.image} alt={product.name} className="h-[520px] w-full object-cover" />
          </div>
          <div className="space-y-6 rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-900/5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-brand-700">{product.category}</p>
                <h1 className="mt-3 text-3xl font-semibold text-slate-900">{product.name}</h1>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">⭐ {product.rating}</span>
            </div>
            <p className="text-2xl font-semibold text-slate-900">₹{product.price.toLocaleString()}</p>
            <p className="text-slate-600 leading-8">{product.description}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <AddToCartButton product={product} />
              <a href="/cart" className="inline-flex items-center justify-center rounded-3xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">View cart</a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
