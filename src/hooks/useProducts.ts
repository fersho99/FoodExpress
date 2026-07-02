"use client";

import { useEffect, useState, useCallback } from "react";
import { getProducts } from "@/lib/api/products";
import { Product } from "@/lib/types/product";
import { CartItem } from "@/lib/types/cart";
import { delay } from "@/lib/utils/delay";

export type EstadoInicio = "splash" | "loading" | "ready" | "error";

const DURACION_SPLASH_MS = 2000;

export function useProducts() {
  const [estado, setEstado] = useState<EstadoInicio>("splash");
  const [productos, setProductos] = useState<Product[]>([]);

  useEffect(() => {
    let mounted = true;

    const iniciar = async () => {
      const fetchPromise = getProducts();
      await delay(DURACION_SPLASH_MS);
      if (!mounted) return;
      setEstado("loading");

      try {
        const data = await fetchPromise;
        if (!mounted) return;
        setProductos(data);
        setEstado("ready");
      } catch {
        if (!mounted) return;
        setEstado("error");
      }
    };

    iniciar();

    return () => {
      mounted = false;
    };
  }, []);

  const reintentar = useCallback(async () => {
    setEstado("loading");
    try {
      const data = await getProducts();
      setProductos(data);
      setEstado("ready");
    } catch {
      setEstado("error");
    }
  }, []);

  function reducirStock(items: CartItem[]) {
    setProductos((prev) =>
      prev.map((p) => {
        const comprado = items.find((i) => i.product.id === p.id);
        if (!comprado) return p;
        return { ...p, stock: Math.max(0, p.stock - comprado.quantity) };
      })
    );
  }

  return { estado, productos, reintentar, reducirStock };
}
