import Link from "next/link";
import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card overflow-hidden">
      <Link href={`/product/${product.id}`} className="block overflow-hidden">
        <img src={product.image} alt={product.name} className="h-64 w-full object-cover transition duration-300 hover:scale-105" />
      </Link>
      <div className="space-y-3 p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700">{product.category}</span>
        </div>
        <p className="text-sm text-slate-600 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between text-sm text-slate-700">
          <span className="font-semibold">₹{product.price.toLocaleString()}</span>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-800">⭐ {product.rating}</span>
        </div>
        <Link href={`/product/${product.id}`} className="inline-flex w-full items-center justify-center rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
          View Product
        </Link>
      </div>
    </article>
  );
}
