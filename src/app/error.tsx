"use client";

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Error en catálogo:", error);
  }, [error]);

  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <h2 className="text-xl font-semibold text-neutral-900">
        No se pudo cargar el catálogo
      </h2>
      <p className="mt-2 text-sm text-neutral-600">
        {error.message || "Ocurrió un problema al consultar la API."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
      >
        Reintentar
      </button>
    </main>
  );
}