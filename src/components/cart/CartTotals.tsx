"use client";

import { Totales } from "@/lib/utils/calculations";

interface CartTotalsProps {
  totales: Totales;
}

export function CartTotals({ totales }: CartTotalsProps) {
  const { subtotal, iva, descuento, total } = totales;

  return (
    <div className="space-y-2 text-sm">
      <div className="flex justify-between text-neutral-500">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-neutral-500">
        <span>IVA (16%)</span>
        <span>${iva.toFixed(2)}</span>
      </div>
      {descuento > 0 && (
        <div className="flex justify-between text-green-600 font-medium">
          <span>Descuento (10%)</span>
          <span>−${descuento.toFixed(2)}</span>
        </div>
      )}
      <div className="flex justify-between border-t border-neutral-200 pt-2 text-base font-bold text-neutral-900">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  );
}
