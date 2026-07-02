"use client";

import { useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import { INPUT_CLASS } from "@/lib/constants/styles";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { estado, mensajeError, iniciarSesion } = useLogin(() => {
    setUsername("");
    setPassword("");
    onClose();
  });

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await iniciarSesion(username, password);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-7 shadow-2xl">
        <h2 className="mb-1 text-xl font-bold text-neutral-900">Iniciar sesión</h2>
        <p className="mb-6 text-sm text-neutral-500">Ingresa tus datos para continuar con tu pedido.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-neutral-700">
              Nombre de usuario
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ej. emilys"
              disabled={estado === "loading"}
              autoFocus
              maxLength={40}
              className={`${INPUT_CLASS} disabled:bg-neutral-50 disabled:text-neutral-400`}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-neutral-700">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              disabled={estado === "loading"}
              maxLength={60}
              className={`${INPUT_CLASS} disabled:bg-neutral-50 disabled:text-neutral-400`}
            />
          </div>

          {estado === "error" && (
            <div className="rounded-xl bg-red-50 px-4 py-3">
              <p className="text-xs text-red-600">{mensajeError}</p>
            </div>
          )}

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-neutral-200 py-2.5 text-sm text-neutral-600 hover:bg-neutral-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={estado === "loading" || !username.trim() || !password.trim()}
              className="flex-1 rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {estado === "loading" ? "Verificando..." : "Entrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
