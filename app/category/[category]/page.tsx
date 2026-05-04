import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

type Props = {
  params: { category: string };
};

async function getProductsByCategory(category: string) {
  const res = await fetch(`${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/products?category=${encodeURIComponent(category)}`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json() as Promise<Product[]>;
}

export default async function CategoryPage({ params }: Props) {
  const products = await getProductsByCategory(params.category);
  if (!products.length) {
    notFound();
  }

  const categoryName = params.category.charAt(0).toUpperCase() + params.category.slice(1);

  return (
    <main className="min-h-screen">
      <Header />
      <section className="container py-10">
        <div className="space-y-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-700">Category</p>
            <h1 className="text-4xl font-semibold text-slate-900">{categoryName}</h1>
            <p className="mt-2 text-slate-600">Explore our {categoryName.toLowerCase()} collection.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
