"use client";

import Image from "next/image";
import { CartItem } from "@/lib/types/cart";
import { useCartStore } from "@/store/useCartStore";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const { product, quantity } = item;

  function decrement() {
    if (quantity > 1) {
      updateQuantity(product.id, quantity - 1);
    } else {
      removeItem(product.id);
    }
  }

  function increment() {
    if (quantity < product.stock) {
      updateQuantity(product.id, quantity + 1);
    }
  }

  return (
    <div className="flex gap-3 py-4 border-b border-neutral-100 last:border-0">
      <div className="relative h-16 w-16 shrink-0 rounded-xl bg-neutral-50 overflow-hidden">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-contain p-2"
          sizes="64px"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <p className="text-xs font-medium text-neutral-800 line-clamp-2 leading-snug">
          {product.title}
        </p>
        <p className="text-sm font-bold text-orange-500">
          ${(product.price * quantity).toFixed(2)}
        </p>

        <div className="mt-auto flex items-center gap-2">
          <div className="flex items-center rounded-full border border-neutral-200 overflow-hidden">
            <button
              onClick={decrement}
              className="px-2.5 py-1 text-sm text-neutral-600 hover:bg-neutral-100"
            >
              −
            </button>
            <span className="w-7 text-center text-xs font-semibold">
              {quantity}
            </span>
            <button
              onClick={increment}
              disabled={quantity >= product.stock}
              className="px-2.5 py-1 text-sm text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeItem(product.id)}
            className="ml-auto text-xs text-neutral-300 hover:text-red-400 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
