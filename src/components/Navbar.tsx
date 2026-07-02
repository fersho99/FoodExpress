"use client";

import { useCartStore } from "@/store/useCartStore";
import { useSessionStore } from "@/store/useSessionStore";

interface NavbarProps {
  onCartOpen: () => void;
  onLoginOpen: () => void;
}

export function Navbar({ onCartOpen, onLoginOpen }: NavbarProps) {
  const items = useCartStore((s) => s.items);
  const user = useSessionStore((s) => s.user);
  const logout = useSessionStore((s) => s.logout);

  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-neutral-100 bg-white px-6 py-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-xl font-black text-orange-500">Food</span>
        <span className="font-semibold text-neutral-800 tracking-tight">
          Express
        </span>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-neutral-600">
              Hola, {user.firstName}
            </span>
            <button
              onClick={logout}
              className="text-xs text-neutral-400 underline-offset-2 hover:underline hover:text-neutral-600"
            >
              Salir
            </button>
          </div>
        ) : (
          <button
            onClick={onLoginOpen}
            className="text-sm text-neutral-600 hover:text-neutral-900"
          >
            Iniciar sesión
          </button>
        )}

        <button
          onClick={onCartOpen}
          className="relative flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 active:scale-95 transition-transform"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          Mi pedido
          {totalItems > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-orange-500">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
