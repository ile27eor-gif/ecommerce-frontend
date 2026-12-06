"use client";

import { useState } from "react";
import { createOrderAction } from "@/app/actions";
import type { CartItem, Order } from "@/lib/types";

interface CheckoutFormProps {
  items?: CartItem[];
}

export function CheckoutForm({ items = [] }: CheckoutFormProps) {
  const safeItems = Array.isArray(items) ? items : [];
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const total = safeItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );

  async function handleCheckout() {
    setLoading(true);
    setErrorMsg(null);

    try {
      const order = await createOrderAction(safeItems);
      setCreatedOrder(order);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Error al procesar el checkout."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-lg border border-neutral-200 p-6">
      <h2 className="text-lg font-semibold text-neutral-900">
        Resumen del pedido
      </h2>

      {safeItems.length === 0 ? (
        <p className="mt-3 text-sm text-neutral-600">
          No hay productos en el carrito para procesar el checkout.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-neutral-200 text-sm">
          {safeItems.map((item) => (
            <li
              key={item.product.id}
              className="flex items-center justify-between py-2"
            >
              <span>
                {item.product.name} × {item.quantity}
              </span>
              <span className="font-medium">
                ${(Number(item.product.price) * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-neutral-200 pt-4 font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      {errorMsg ? (
        <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">
          {errorMsg}
        </p>
      ) : null}

      {createdOrder ? (
        <div className="mt-4 rounded bg-emerald-50 p-3 text-sm text-emerald-800">
          Orden #{createdOrder.id} creada con estado: {createdOrder.status}.
        </div>
      ) : null}

      <button
        type="button"
        disabled={loading || safeItems.length === 0}
        onClick={handleCheckout}
        className="mt-6 w-full rounded bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
      >
        {loading ? "Procesando..." : "Confirmar orden"}
      </button>
    </section>
  );
}

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold text-neutral-900">Checkout</h1>
      <CheckoutForm items={[]} />
    </main>
  );
}