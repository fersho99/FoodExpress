import { CartItem } from "@/lib/types/cart";

export function validarInventario(items: CartItem[]): void {
  const sinStock = items.find((i) => i.quantity > i.product.stock);

  if (sinStock) {
    throw new Error(
      `No hay suficiente inventario de "${sinStock.product.title}" (disponible: ${sinStock.product.stock})`
    );
  }
}
