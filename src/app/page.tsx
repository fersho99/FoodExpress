"use client";

import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { SplashScreen } from "@/components/SplashScreen";
import { Navbar } from "@/components/Navbar";
import { CatalogView } from "@/components/catalog/CatalogView";
import { CartPanel } from "@/components/cart/CartPanel";
import { LoginModal } from "@/components/auth/LoginModal";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";

export default function Home() {
  const { estado, productos, reintentar, reducirStock } = useProducts();
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (estado === "splash") return <SplashScreen />;

  return (
    <>
      <Navbar
        onCartOpen={() => setCartOpen(true)}
        onLoginOpen={() => setLoginOpen(true)}
      />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-neutral-900">Menú</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Selecciona los productos que deseas ordenar
          </p>
        </div>

        {estado === "loading" && (
          <div className="flex flex-col items-center gap-4 py-24 text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-200 border-t-orange-500" />
            <p className="text-sm text-neutral-400">Cargando menú...</p>
          </div>
        )}

        {estado === "error" && (
          <div className="flex flex-col items-center gap-3 py-24 text-center">
            <p className="text-base font-medium text-neutral-700">
              No se pudo cargar el menú
            </p>
            <p className="text-sm text-neutral-400">
              Revisa tu conexión e inténtalo de nuevo.
            </p>
            <button
              onClick={reintentar}
              className="mt-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"
            >
              Reintentar
            </button>
          </div>
        )}

        {estado === "ready" && <CatalogView productos={productos} />}
      </main>

      <CartPanel
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        onLoginRequired={() => {
          setCartOpen(false);
          setLoginOpen(true);
        }}
      />

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onStockUpdate={reducirStock}
      />
    </>
  );
}
