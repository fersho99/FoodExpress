"use client";

import { useCartStore } from "@/store/useCartStore";
import { useSessionStore } from "@/store/useSessionStore";
import { calcularTotales } from "@/lib/utils/calculations";
import { CartItemRow } from "./CartItemRow";
import { CartTotals } from "./CartTotals";

interface CartPanelProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
  onLoginRequired: () => void;
}

export function CartPanel({
  open,
  onClose,
  onCheckout,
  onLoginRequired,
}: CartPanelProps) {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const user = useSessionStore((s) => s.user);

  const totales = calcularTotales(items);

  function handleFinalizar() {
    if (!user) {
      onLoginRequired();
      return;
    }
    onCheckout();
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-88 flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
          <h2 className="font-bold text-neutral-900">Tu pedido</h2>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 text-neutral-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <p className="text-sm text-neutral-400">
                Tu pedido está vacío.
              </p>
              <button
                onClick={onClose}
                className="text-sm text-orange-500 hover:underline"
              >
                Ver menú
              </button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-neutral-100 px-5 py-5 space-y-4">
            <CartTotals totales={totales} />

            <div className="flex gap-2">
              <button
                onClick={clearCart}
                className="flex-1 rounded-xl border border-neutral-200 py-2.5 text-sm text-neutral-600 hover:bg-neutral-50"
              >
                Vaciar
              </button>
              <button
                onClick={handleFinalizar}
                className="flex-1 rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 active:scale-95 transition-transform"
              >
                Finalizar compra
              </button>
            </div>

            {!user && (
              <p className="text-center text-xs text-neutral-400">
                Necesitas{" "}
                <button
                  onClick={onLoginRequired}
                  className="text-orange-500 hover:underline"
                >
                  iniciar sesión
                </button>{" "}
                para continuar.
              </p>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
