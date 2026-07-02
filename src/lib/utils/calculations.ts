import { CartItem } from "@/lib/types/cart";

const TASA_IVA = 0.16;
const UMBRAL_DESCUENTO = 500;
const PORCENTAJE_DESCUENTO = 0.1;

export interface Totales {
  subtotal: number;
  iva: number;
  descuento: number;
  total: number;
}

export function calcSubtotal(items: CartItem[]): number {
  return items.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
}

export function calcIVA(subtotal: number): number {
  return subtotal * TASA_IVA;
}

export function calcDescuento(subtotal: number): number {
  return subtotal > UMBRAL_DESCUENTO ? subtotal * PORCENTAJE_DESCUENTO : 0;
}

export function calcularTotales(items: CartItem[]): Totales {
  const subtotal = calcSubtotal(items);
  const iva = calcIVA(subtotal);
  const descuento = calcDescuento(subtotal);
  const total = subtotal + iva - descuento;

  return { subtotal, iva, descuento, total };
}
