"use client";

import { useState } from "react";
import { useCartStore } from "@/store/useCartStore";
import { useSessionStore } from "@/store/useSessionStore";
import { useCheckout, PasoInfo } from "@/hooks/useCheckout";
import { calcularTotales } from "@/lib/utils/calculations";
import { CartItem } from "@/lib/types/cart";
import { CartTotals } from "@/components/cart/CartTotals";
import { VisaIcon, MastercardIcon } from "@/components/ui/CardIcon";
import {
  detectCardType,
  formatearNumeroTarjeta,
  formatearExpiracion,
  generarClave,
  validarExpiracion,
} from "@/lib/utils/checkout";
import { INPUT_CLASS } from "@/lib/constants/styles";
import { CARD_NUMBER_LENGTH, CVV_LENGTH, EXPIRY_LENGTH, POSTAL_CODE_LENGTH } from "@/lib/constants/validation";
import { Ticket } from "./Ticket";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
  onStockUpdate: (items: CartItem[]) => void;
}

export type MetodoEntrega = "recoger" | "domicilio";

function PasoIcono({ estado }: { estado: PasoInfo["estado"] }) {
  if (estado === "ok")
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-xs text-green-600">✓</span>
    );
  if (estado === "error")
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-xs text-red-500">✗</span>
    );
  if (estado === "activo")
    return (
      <span className="flex h-5 w-5 items-center justify-center">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
      </span>
    );
  return (
    <span className="flex h-5 w-5 items-center justify-center">
      <span className="h-2 w-2 rounded-full bg-neutral-200" />
    </span>
  );
}

export function CheckoutModal({ open, onClose, onStockUpdate }: CheckoutModalProps) {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const user = useSessionStore((s) => s.user);
  const { pasos, fase, resultado, ejecutar, reset } = useCheckout();
  const [confirmado, setConfirmado] = useState(false);

  const [metodoEntrega, setMetodoEntrega] = useState<MetodoEntrega>("recoger");
  const [calle, setCalle] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [estadoDir, setEstadoDir] = useState("");
  const [codigoPostal, setCodigoPostal] = useState("");

  const [numeroTarjeta, setNumeroTarjeta] = useState("");
  const [expiracion, setExpiracion] = useState("");
  const [cvv, setCvv] = useState("");

  if (!open) return null;

  const totales = calcularTotales(items);

  const entregaValida =
    metodoEntrega === "recoger" ||
    (calle.trim() !== "" && ciudad.trim() !== "" && estadoDir.trim() !== "" && codigoPostal.trim() !== "");

  const rawCard = numeroTarjeta.replace(/\s/g, "");
  const tipoTarjeta = detectCardType(rawCard);

  const expiracionCompleta = expiracion.length === EXPIRY_LENGTH;
  const expiracionValida = validarExpiracion(expiracion);
  const expiracionError = expiracionCompleta && !expiracionValida;

  const pagoValido =
    rawCard.length === CARD_NUMBER_LENGTH &&
    expiracionCompleta &&
    expiracionValida &&
    cvv.length === CVV_LENGTH;

  const formularioValido = entregaValida && pagoValido;

  function handleConfirmar() {
    if (!formularioValido) return;

    const entrega =
      metodoEntrega === "recoger"
        ? { metodo: "recoger" as const }
        : {
            metodo: "domicilio" as const,
            direccion: {
              calle: calle.trim(),
              ciudad: ciudad.trim(),
              estado: estadoDir.trim(),
              codigoPostal: codigoPostal.trim(),
            },
          };

    const pago = {
      tipo: tipoTarjeta,
      ultimosDigitos: rawCard.slice(-4),
    };

    const clave = generarClave();
    setConfirmado(true);
    ejecutar(items, user!.id, entrega, pago, clave, onStockUpdate);
  }

  function handleReintentar() {
    const clave = generarClave();
    ejecutar(
      items,
      user!.id,
      { metodo: "recoger" },
      { tipo: "unknown", ultimosDigitos: "" },
      clave,
      onStockUpdate
    );
  }

  function handleClose() {
    if (fase === "exito") clearCart();
    reset();
    setConfirmado(false);
    setMetodoEntrega("recoger");
    setCalle("");
    setCiudad("");
    setEstadoDir("");
    setCodigoPostal("");
    setNumeroTarjeta("");
    setExpiracion("");
    setCvv("");
    onClose();
  }

  const titulo = !confirmado ? "Completar pedido" : fase === "exito" ? "" : "Procesando tu pedido";
  const subtitulo = !confirmado
    ? "Indica cómo quieres recibir tu orden."
    : fase === "exito"
    ? ""
    : "Por favor espera, estamos confirmando tu orden...";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <div className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {fase === "exito" && resultado ? (
          <Ticket resultado={resultado} user={user!} onClose={handleClose} />
        ) : !confirmado ? (
          <div className="space-y-6 p-7">
            <div>
              <h2 className="text-xl font-bold text-neutral-900">{titulo}</h2>
              <p className="mt-1 text-sm text-neutral-500">{subtitulo}</p>
            </div>

            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-400">Método de entrega</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => setMetodoEntrega("recoger")}
                  className={`flex-1 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-colors ${
                    metodoEntrega === "recoger"
                      ? "border-orange-500 bg-orange-50 text-orange-700"
                      : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                  }`}
                >
                  <svg className="mx-auto mb-1 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                  Recoger en tienda
                </button>
                <button
                  onClick={() => setMetodoEntrega("domicilio")}
                  className={`flex-1 rounded-xl border-2 px-4 py-3 text-sm font-medium transition-colors ${
                    metodoEntrega === "domicilio"
                      ? "border-orange-500 bg-orange-50 text-orange-700"
                      : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                  }`}
                >
                  <svg className="mx-auto mb-1 h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                  Enviar a domicilio
                </button>
              </div>

              {metodoEntrega === "domicilio" && (
                <div className="mt-4 space-y-3">
                  <input
                    type="text"
                    value={calle}
                    onChange={(e) => setCalle(e.target.value)}
                    placeholder="Calle y número"
                    maxLength={100}
                    className={INPUT_CLASS}
                  />
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={ciudad}
                      onChange={(e) => setCiudad(e.target.value)}
                      placeholder="Ciudad"
                      maxLength={60}
                      className={`flex-1 rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100`}
                    />
                    <input
                      type="text"
                      value={estadoDir}
                      onChange={(e) => setEstadoDir(e.target.value)}
                      placeholder="Estado"
                      maxLength={40}
                      className={`flex-1 rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100`}
                    />
                  </div>
                  <input
                    type="text"
                    value={codigoPostal}
                    onChange={(e) => setCodigoPostal(e.target.value.replace(/\D/g, "").slice(0, POSTAL_CODE_LENGTH))}
                    placeholder="Código postal"
                    maxLength={POSTAL_CODE_LENGTH}
                    className={INPUT_CLASS}
                  />
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-400">Pago con tarjeta</h3>
              <div className="space-y-3">
                <div className="relative">
                  <input
                    type="text"
                    value={numeroTarjeta}
                    onChange={(e) => setNumeroTarjeta(formatearNumeroTarjeta(e.target.value))}
                    placeholder="Número de tarjeta"
                    maxLength={19}
                    className={`${INPUT_CLASS} pr-12 tracking-wider`}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2">
                    {tipoTarjeta === "visa" && <VisaIcon />}
                    {tipoTarjeta === "mastercard" && <MastercardIcon />}
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={expiracion}
                      onChange={(e) => setExpiracion(formatearExpiracion(e.target.value))}
                      placeholder="MM/AA"
                      maxLength={EXPIRY_LENGTH}
                      className={`flex-1 rounded-xl border px-4 py-2.5 text-sm outline-none focus:ring-2 ${
                        expiracionError
                          ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                          : "border-neutral-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                    />
                    <input
                      type="text"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, CVV_LENGTH))}
                      placeholder="CVV"
                      maxLength={CVV_LENGTH}
                      className="flex-1 rounded-xl border border-neutral-200 px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                    />
                  </div>
                  {expiracionError && (
                    <p className="text-xs text-red-500">
                      Fecha inválida o tarjeta vencida. Verifica el mes y año.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-neutral-50 p-4">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-400">Resumen</h3>
              <ul className="mb-3 divide-y divide-neutral-200/50 text-sm">
                {items.map((item) => (
                  <li key={item.product.id} className="flex justify-between py-1.5">
                    <span className="text-neutral-600 text-xs line-clamp-1">
                      {item.product.title}{" "}
                      <span className="text-neutral-400">x{item.quantity}</span>
                    </span>
                    <span className="font-medium text-neutral-900">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <CartTotals totales={totales} />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleClose}
                className="flex-1 rounded-xl border border-neutral-200 py-2.5 text-sm text-neutral-600 hover:bg-neutral-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmar}
                disabled={!formularioValido}
                className="flex-1 rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 active:scale-95 transition-transform disabled:opacity-40"
              >
                Confirmar pedido
              </button>
            </div>
          </div>
        ) : (
          <div className="p-7">
            <h2 className="mb-1 text-xl font-bold text-neutral-900">{titulo}</h2>
            <p className="mb-8 text-sm text-neutral-500">{subtitulo}</p>

            <ul className="space-y-4">
              {pasos.map((paso) => (
                <li key={paso.id} className="flex items-center gap-3">
                  <PasoIcono estado={paso.estado} />
                  <span
                    className={`text-sm transition-colors ${
                      paso.estado === "ok"
                        ? "text-neutral-700"
                        : paso.estado === "activo"
                        ? "font-semibold text-orange-500"
                        : paso.estado === "error"
                        ? "text-red-500"
                        : "text-neutral-300"
                    }`}
                  >
                    {paso.label}
                  </span>
                </li>
              ))}
            </ul>

            {fase === "error" && (
              <div className="mt-6 rounded-2xl bg-red-50 p-4">
                <p className="text-sm font-medium text-red-700">No se pudo procesar el pedido</p>
                <p className="mt-1 text-xs text-red-500">
                  Ocurrió un error al procesar la compra. Intenta de nuevo.
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={handleReintentar}
                    className="flex-1 rounded-xl bg-orange-500 py-2 text-sm font-semibold text-white hover:bg-orange-600"
                  >
                    Reintentar
                  </button>
                  <button
                    onClick={handleClose}
                    className="flex-1 rounded-xl border border-neutral-200 py-2 text-sm text-neutral-600 hover:bg-neutral-50"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
