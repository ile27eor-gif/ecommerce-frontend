import Link from "next/link";
import { notFound } from "next/navigation";
import { apiFetch } from "@/lib/api";
import type { Product } from "@/lib/types";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;

  let product: Product | null = null;
  try {
    product = await apiFetch<Product>(`/products/${id}`);
  } catch {
    product = null;
  }

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/"
        className="text-sm text-neutral-600 underline hover:text-neutral-900"
      >
        ← Volver al catálogo
      </Link>

      <div className="mt-6 rounded-lg border border-neutral-200 p-6">
        <h1 className="text-2xl font-bold text-neutral-900">{product.name}</h1>
        {product.description ? (
          <p className="mt-3 text-sm text-neutral-600">{product.description}</p>
        ) : null}

        <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
          <span className="text-xl font-semibold text-neutral-900">
            ${Number(product.price).toFixed(2)}
          </span>
          <span className="text-sm text-neutral-600">
            Stock: {product.stock}
          </span>
        </div>
      </div>
    </main>
  );
}