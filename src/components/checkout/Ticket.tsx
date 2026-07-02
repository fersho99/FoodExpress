"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { SessionUser } from "@/store/useSessionStore";
import { ResultadoCheckout } from "@/hooks/useCheckout";
import { CardIcon } from "@/components/ui/CardIcon";

interface TicketProps {
  resultado: ResultadoCheckout;
  user: SessionUser;
  onClose: () => void;
}

export function Ticket({ resultado, user, onClose }: TicketProps) {
  const { totales, carrito, entrega, pago, clave } = resultado;
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  useEffect(() => {
    QRCode.toDataURL(`Pedido #${carrito.id} - Clave: ${clave}`, {
      width: 180,
      margin: 1,
      color: { dark: "#171717", light: "#ffffff" },
    })
      .then(setQrUrl)
      .catch(() => setQrUrl(null));
  }, [carrito.id, clave]);

  const ahora = new Date();
  const fecha = ahora.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const hora = ahora.toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="max-h-[90vh] overflow-y-auto">
      <div className="bg-orange-500 px-6 py-6 text-center text-white">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-2xl">✓</div>
        <h2 className="text-xl font-bold">Pedido confirmado</h2>
        <p className="mt-0.5 text-sm text-orange-100">Orden #{carrito.id}</p>
      </div>

      <div className="space-y-5 p-6">
        <div className="flex flex-col items-center gap-3">
          {qrUrl ? (
            <div className="relative h-44 w-44 rounded-2xl border border-neutral-200 overflow-hidden bg-white p-2">
              <Image
                src={qrUrl}
                alt={`Clave: ${clave}`}
                fill
                className="object-contain p-1"
                sizes="180px"
                priority
              />
            </div>
          ) : (
            <div className="flex h-44 w-44 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 text-xs text-neutral-400">
              Sin QR
            </div>
          )}
          <div className="text-center">
            <p className="text-xs text-neutral-400 uppercase tracking-wider font-bold">Clave de verificación</p>
            <p className="mt-1 text-2xl font-black tracking-widest text-neutral-900 select-all">{clave}</p>
            <p className="mt-1 text-xs text-neutral-400">Muestra este código QR o la clave al recoger tu pedido.</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-neutral-50 p-4">
          {user.image ? (
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
              <Image src={user.image} alt={user.firstName} fill className="object-cover" sizes="44px" />
            </div>
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-500">
              {user.firstName[0]}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-neutral-900">{user.firstName} {user.lastName}</p>
            <p className="text-xs text-neutral-500">@{user.username}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs font-medium text-neutral-700">{fecha}</p>
            <p className="text-xs text-neutral-400">{hora}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-neutral-50 p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Entrega</p>
            {entrega.metodo === "recoger" ? (
              <div className="flex items-center gap-1.5 text-sm text-neutral-700">
                <svg className="h-4 w-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
                Recoger en tienda
              </div>
            ) : (
              <div className="text-sm text-neutral-700 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-orange-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                  Enviar a domicilio
                </div>
                {entrega.direccion && (
                  <p className="text-xs text-neutral-500 pl-6">
                    {entrega.direccion.calle}, {entrega.direccion.ciudad}, {entrega.direccion.estado} CP {entrega.direccion.codigoPostal}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="rounded-xl bg-neutral-50 p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Pago</p>
            <div className="flex items-center gap-1.5 text-sm text-neutral-700">
              <CardIcon tipo={pago.tipo} />
              <span>**** {pago.ultimosDigitos}</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-400">Productos</h3>
          <ul className="space-y-2">
            {carrito.products.map((p) => (
              <li key={p.id} className="flex items-baseline justify-between gap-3 text-sm">
                <span className="flex-1 text-neutral-700 line-clamp-1">
                  {p.title}
                  <span className="text-neutral-400"> x{p.quantity}</span>
                </span>
                <span className="shrink-0 font-semibold text-neutral-900">${p.total.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-neutral-100 p-4 space-y-2 text-sm">
          <div className="flex justify-between text-neutral-500">
            <span>Subtotal</span>
            <span>${totales.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-neutral-500">
            <span>IVA (16%)</span>
            <span>${totales.iva.toFixed(2)}</span>
          </div>
          {totales.descuento > 0 && (
            <div className="flex justify-between font-medium text-green-600">
              <span>Descuento (10%)</span>
              <span>-${totales.descuento.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-neutral-100 pt-2 text-base font-bold text-neutral-900">
            <span>Total pagado</span>
            <span>${totales.total.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full rounded-2xl bg-orange-500 py-3 text-sm font-bold text-white hover:bg-orange-600 active:scale-95 transition-transform"
        >
          Volver al menú
        </button>
      </div>
    </div>
  );
}
