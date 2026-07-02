"use client";

import { useState } from "react";
import { findUserByUsername } from "@/lib/api/users";
import { useSessionStore } from "@/store/useSessionStore";

export type LoginEstado = "idle" | "loading" | "error";

export function useLogin(onSuccess?: () => void) {
  const login = useSessionStore((s) => s.login);
  const [estado, setEstado] = useState<LoginEstado>("idle");
  const [mensajeError, setMensajeError] = useState("");

  async function iniciarSesion(username: string, password: string) {
    if (!username.trim() || !password.trim()) return;

    setEstado("loading");
    setMensajeError("");

    try {
      const user = await findUserByUsername(username.trim());

      if (!user) {
        setMensajeError("Usuario no encontrado. Verifica el nombre de usuario.");
        setEstado("error");
        return;
      }

      if (user.password !== password.trim()) {
        setMensajeError("Contraseña incorrecta. Intenta de nuevo.");
        setEstado("error");
        return;
      }

      const { password: _pw, ...safeUser } = user;
      login(safeUser);
      setEstado("idle");
      onSuccess?.();
    } catch {
      setMensajeError("Error de conexión. Intenta de nuevo.");
      setEstado("error");
    }
  }

  return { estado, mensajeError, iniciarSesion };
}
