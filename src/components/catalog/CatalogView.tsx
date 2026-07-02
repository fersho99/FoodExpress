"use client";

import { useMemo, useState } from "react";
import { Product } from "@/lib/types/product";
import { ProductCard } from "./ProductCard";
import { CatalogFilters } from "./CatalogFilters";

interface CatalogViewProps {
  productos: Product[];
}

export function CatalogView({ productos }: CatalogViewProps) {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("");
  const [orden, setOrden] = useState("");

  const categorias = useMemo(
    () => [...new Set(productos.map((p) => p.category))].sort(),
    [productos]
  );

  const productosFiltrados = useMemo(() => {
    let lista = [...productos];

    if (busqueda.trim()) {
      const q = busqueda.toLowerCase();
      lista = lista.filter((p) => p.title.toLowerCase().includes(q));
    }

    if (categoriaActiva) {
      lista = lista.filter((p) => p.category === categoriaActiva);
    }

    switch (orden) {
      case "precio-asc":
        lista.sort((a, b) => a.price - b.price);
        break;
      case "precio-desc":
        lista.sort((a, b) => b.price - a.price);
        break;
      case "nombre-asc":
        lista.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "nombre-desc":
        lista.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }

    return lista;
  }, [productos, busqueda, categoriaActiva, orden]);

  return (
    <section>
      <CatalogFilters
        busqueda={busqueda}
        onBusqueda={setBusqueda}
        categorias={categorias}
        categoriaActiva={categoriaActiva}
        onCategoria={setCategoriaActiva}
        orden={orden}
        onOrden={setOrden}
      />

      {productosFiltrados.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-20 text-center">
          <p className="text-neutral-400">No se encontraron productos.</p>
          <button
            onClick={() => {
              setBusqueda("");
              setCategoriaActiva("");
              setOrden("");
            }}
            className="text-sm text-orange-500 hover:underline"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <>
          <p className="mb-4 text-xs text-neutral-400">
            {productosFiltrados.length} producto
            {productosFiltrados.length !== 1 ? "s" : ""}
          </p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {productosFiltrados.map((p, i) => (
              <li key={p.id}>
                <ProductCard product={p} priority={i === 0} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
