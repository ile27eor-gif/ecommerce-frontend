import { cookies } from "next/headers";

export const AUTH_COOKIE_NAME = "ecommerce_token";

export async function getAuthToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(AUTH_COOKIE_NAME)?.value ?? null;
}

export function extractToken(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const obj = payload as Record<string, unknown>;
  if (typeof obj.token === "string") return obj.token;
  if (typeof obj.access_token === "string") return obj.access_token;
  if (obj.data && typeof obj.data === "object") {
    const dataObj = obj.data as Record<string, unknown>;
    if (typeof dataObj.token === "string") return dataObj.token;
    if (typeof dataObj.access_token === "string") return dataObj.access_token;
  }
  return null;
}