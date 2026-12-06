"use server";

import { cookies } from "next/headers";
import { apiFetch } from "@/lib/api";
import { AUTH_COOKIE_NAME, extractToken } from "@/lib/auth";
import type { AuthResponse, CartItem, Order } from "@/lib/types";

export async function loginAction(email: string, password: string) {
  const response = await apiFetch<AuthResponse>("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  const token = extractToken(response);
  if (!token) {
    throw new Error("El backend no devolvió un token válido.");
  }

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });

  return { ok: true };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });

  return { ok: true };
}

export async function createOrderAction(items: CartItem[]) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("El carrito está vacío.");
  }

  const payload = {
    items: items.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
    })),
  };

  const order = await apiFetch<Order>("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
    requireAuth: true,
  });

  return order;
}