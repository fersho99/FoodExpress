import { DummyCart, NewCartPayload } from "@/lib/types/cart";

export async function submitOrder(
  payload: NewCartPayload
): Promise<DummyCart> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/carts/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("No se pudo enviar el pedido al servidor");
  }

  return res.json();
}

export async function validarConexion(): Promise<void> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    throw new Error("Sin conexión a internet");
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/carts`, { method: "HEAD" });
  if (!res.ok) {
    throw new Error("No hay conexión con el servidor");
  }
}
