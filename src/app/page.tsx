import { Suspense } from "react";
import { apiFetch } from "@/lib/api";
import type { Product } from "@/lib/types";

type ProductsResponse = Product[] | { data?: Product[] };

function normalizeProducts(payload: ProductsResponse): Product[] {
  if (Array.isArray(payload)) return payload;
  if (payload && Array.isArray(payload.data)) return payload.data;
  return [];
}

function CatalogSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="h-64 animate-pulse rounded-lg border border-neutral-200 bg-neutral-100"
        />
      ))}
    </div>
  );
}

async function ProductCatalog() {
  const raw = await apiFetch<ProductsResponse>("/products");
  const products = normalizeProducts(raw);

  if (products.length === 0) {
    return (
      <p className="rounded-lg border border-neutral-200 p-6 text-sm text-neutral-600">
        No hay productos disponibles por el momento.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <article
          key={product.id}
          className="flex flex-col justify-between rounded-lg border border-neutral-200 p-4"
        >
          <div>
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.name}
                className="mb-4 h-44 w-full rounded object-cover"
              />
            ) : null}
            <h2 className="text-base font-semibold text-neutral-900">
              {product.name}
            </h2>
            {product.description ? (
              <p className="mt-1 line-clamp-2 text-sm text-neutral-600">
                {product.description}
              </p>
            ) : null}
          </div>

          <div className="mt-4 flex items-center justify-between pt-2">
            <span className="text-base font-bold text-neutral-900">
              ${Number(product.price).toFixed(2)}
            </span>
            {typeof product.stock === "number" ? (
              <span className="text-xs text-neutral-500">
                Stock: {product.stock}
              </span>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-neutral-900">Catálogo</h1>
        <p className="text-sm text-neutral-600">
          Productos sincronizados con la API de Laravel 12.
        </p>
      </header>

      <Suspense fallback={<CatalogSkeleton />}>
        <ProductCatalog />
      </Suspense>
    </main>
  );
}