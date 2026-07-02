"use client";

import Image from "next/image";
import { Product } from "@/lib/types/product";
import { useCartStore } from "@/store/useCartStore";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

function StarRating({ rate }: { rate: number }) {
  const llenas = Math.round(rate);
  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-amber-400">
        {"★".repeat(llenas)}
        {"☆".repeat(5 - llenas)}
      </span>
      <span className="text-xs text-neutral-400">{rate.toFixed(1)}</span>
    </div>
  );
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const enCarrito = useCartStore((s) => s.items.find((i) => i.product.id === product.id)?.quantity ?? 0);
  const agotado = product.stock === 0 || enCarrito >= product.stock;

  return (
    <div className="flex flex-col rounded-2xl border border-neutral-100 bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-44 bg-neutral-50">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="object-contain p-5"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
        />
        {agotado && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <span className="rounded-full bg-neutral-200 px-3 py-1 text-xs font-medium text-neutral-500">
              {product.stock === 0 ? "Sin stock" : "Máximo en carrito"}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-orange-500">
          {product.category}
        </span>

        <p className="text-sm font-medium text-neutral-800 line-clamp-2 leading-snug">
          {product.title}
        </p>

        <StarRating rate={product.rating} />

        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <p className="text-lg font-bold text-neutral-900">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-xs text-neutral-400">
              Stock: {product.stock}
            </p>
          </div>

          <button
            disabled={agotado}
            onClick={() => addItem(product)}
            className="rounded-full bg-orange-500 px-4 py-1.5 text-xs font-semibold text-white hover:bg-orange-600 active:scale-95 transition-transform disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
          >
            + Agregar
          </button>
        </div>
      </div>
    </div>
  );
}
