"use client";

import { INPUT_CLASS } from "@/lib/constants/styles";

interface CatalogFiltersProps {
  busqueda: string;
  onBusqueda: (v: string) => void;
  categorias: string[];
  categoriaActiva: string;
  onCategoria: (v: string) => void;
  orden: string;
  onOrden: (v: string) => void;
}

export function CatalogFilters({
  busqueda,
  onBusqueda,
  categorias,
  categoriaActiva,
  onCategoria,
  orden,
  onOrden,
}: CatalogFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      <div className="relative flex-1 min-w-52">
        <svg
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="search"
          placeholder="Buscar en el menú..."
          value={busqueda}
          onChange={(e) => onBusqueda(e.target.value)}
          className={`${INPUT_CLASS} pl-9 bg-white`}
        />
      </div>

      <select
        value={categoriaActiva}
        onChange={(e) => onCategoria(e.target.value)}
        className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 cursor-pointer"
      >
        <option value="">Todas las categorías</option>
        {categorias.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        value={orden}
        onChange={(e) => onOrden(e.target.value)}
        className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 cursor-pointer"
      >
        <option value="">Ordenar por</option>
        <option value="precio-asc">Precio: menor → mayor</option>
        <option value="precio-desc">Precio: mayor → menor</option>
        <option value="nombre-asc">Nombre: A → Z</option>
        <option value="nombre-desc">Nombre: Z → A</option>
      </select>
    </div>
  );
}
