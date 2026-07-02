"use client";

import { useCallback, useState } from "react";
import { CartItem, DummyCart } from "@/lib/types/cart";
import { validarConexion, submitOrder } from "@/lib/api/carts";
import { validarInventario } from "@/lib/utils/stock";
import { calcularTotales, Totales } from "@/lib/utils/calculations";

export type PasoId =
  | "conexion"
  | "inventario"
  | "calcular"
  | "enviar"
  | "guardar";

export type EstadoPaso = "pendiente" | "activo" | "ok" | "error";

export interface PasoInfo {
  id: PasoId;
  label: string;
  estado: EstadoPaso;
}

export interface Direccion {
  calle: string;
  ciudad: string;
  estado: string;
  codigoPostal: string;
}

export interface DeliveryInfo {
  metodo: "recoger" | "domicilio";
  direccion?: Direccion;
}

export interface PaymentInfo {
  tipo: "visa" | "mastercard" | "unknown";
  ultimosDigitos: string;
}

export interface ResultadoCheckout {
  totales: Totales;
  carrito: DummyCart;
  entrega: DeliveryInfo;
  pago: PaymentInfo;
  clave: string;
}

const PASOS_BASE: PasoInfo[] = [
  { id: "conexion", label: "Validar conexión", estado: "pendiente" },
  { id: "inventario", label: "Verificar inventario", estado: "pendiente" },
  { id: "calcular", label: "Calcular total", estado: "pendiente" },
  { id: "enviar", label: "Enviar pedido al servidor", estado: "pendiente" },
  { id: "guardar", label: "Guardar compra", estado: "pendiente" },
];

export function useCheckout() {
  const [pasos, setPasos] = useState<PasoInfo[]>(PASOS_BASE);
  const [fase, setFase] = useState<"idle" | "procesando" | "exito" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [resultado, setResultado] = useState<ResultadoCheckout | null>(null);

  const ejecutar = useCallback(async (
    items: CartItem[],
    userId: number,
    entrega: DeliveryInfo,
    pago: PaymentInfo,
    clave: string,
    onSuccess?: (items: CartItem[]) => void
  ) => {
    setPasos(PASOS_BASE);
    setErrorMsg("");
    setResultado(null);
    setFase("procesando");

    function marcar(id: PasoId, estado: EstadoPaso) {
      setPasos((prev) => prev.map((p) => (p.id === id ? { ...p, estado } : p)));
    }

    try {
      marcar("conexion", "activo");
      await validarConexion();
      marcar("conexion", "ok");

      marcar("inventario", "activo");
      validarInventario(items);
      marcar("inventario", "ok");

      marcar("calcular", "activo");
      const totales = calcularTotales(items);
      marcar("calcular", "ok");

      marcar("enviar", "activo");
      const carrito = await submitOrder({
        userId,
        products: items.map((i) => ({ id: i.product.id, quantity: i.quantity })),
      });
      marcar("enviar", "ok");

      marcar("guardar", "activo");
      await new Promise((r) => setTimeout(r, 300));
      marcar("guardar", "ok");

      onSuccess?.(items);
      setResultado({ totales, carrito, entrega, pago, clave });
      setFase("exito");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error desconocido";
      setErrorMsg(msg);
      setFase("error");
      setPasos((prev) =>
        prev.map((p) => (p.estado === "activo" ? { ...p, estado: "error" } : p))
      );
    }
  }, []);

  function reset() {
    setPasos(PASOS_BASE);
    setErrorMsg("");
    setResultado(null);
    setFase("idle");
  }

  return { pasos, fase, errorMsg, resultado, ejecutar, reset };
}
