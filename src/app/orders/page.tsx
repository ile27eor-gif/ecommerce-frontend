import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import type { Order } from "@/lib/types";

async function OrdersList() {
  let orders: Order[] = [];
  let authRequired = false;

  try {
    orders = await apiFetch<Order[]>("/orders", { requireAuth: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : "";
    if (
      msg.includes("401") ||
      msg.includes("unauthenticated") ||
      msg.includes("auth")
    ) {
      authRequired = true;
    } else {
      throw err;
    }
  }

  if (authRequired) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
        <p className="font-medium">Sesión requerida para ver tu historial.</p>
        <Link
          href="/login"
          className="mt-3 inline-block rounded bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800"
        >
          Ir a iniciar sesión
        </Link>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <p className="rounded-lg border border-neutral-200 p-6 text-sm text-neutral-600">
        Aún no tienes órdenes registradas.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <article
          key={order.id}
          className="flex items-center justify-between rounded-lg border border-neutral-200 p-4 text-sm"
        >
          <div>
            <p className="font-semibold text-neutral-900">Orden #{order.id}</p>
            <p className="text-neutral-600">Estado: {order.status}</p>
          </div>
          <p className="font-semibold text-neutral-900">
            ${Number(order.total ?? 0).toFixed(2)}
          </p>
        </article>
      ))}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-900">
          Historial de compras
        </h1>
        <Link
          href="/"
          className="text-sm text-neutral-600 underline hover:text-neutral-900"
        >
          Volver al catálogo
        </Link>
      </div>

      <div className="mt-6">
        <Suspense
          fallback={
            <p className="text-sm text-neutral-600">Cargando historial...</p>
          }
        >
          <OrdersList />
        </Suspense>
      </div>
    </main>
  );
}
