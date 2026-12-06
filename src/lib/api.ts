import { getAuthToken } from "./auth";

const API_BASE =
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://127.0.0.1:8000/api";

interface ApiRequestOptions extends RequestInit {
  requireAuth?: boolean;
}

export async function apiFetch<T>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { requireAuth = false, headers, ...rest } = options;
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${API_BASE.replace(/\/$/, "")}${cleanEndpoint}`;

  const authHeaders: Record<string, string> = {
    Accept: "application/json",
  };

  if (!(rest.body instanceof FormData)) {
    authHeaders["Content-Type"] = "application/json";
  }

  if (requireAuth) {
    const token = await getAuthToken();
    if (!token) {
      throw new Error("No hay sesión activa. Inicia sesión para continuar.");
    }
    authHeaders.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...rest,
    cache: rest.cache ?? "no-store",
    headers: {
      ...authHeaders,
      ...(headers as Record<string, string>),
    },
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data && typeof data === "object" && "message" in data
        ? String((data as { message: unknown }).message)
        : `Error de API (${response.status})`;
    throw new Error(message);
  }

  return data as T;
}