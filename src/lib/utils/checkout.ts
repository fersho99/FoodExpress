import { CARD_NUMBER_LENGTH, ORDER_CODE_LENGTH } from "@/lib/constants/validation";

export function detectCardType(numero: string): "visa" | "mastercard" | "unknown" {
  if (numero.startsWith("4")) return "visa";
  if (/^5[1-5]/.test(numero)) return "mastercard";
  return "unknown";
}

export function formatearNumeroTarjeta(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, CARD_NUMBER_LENGTH);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function formatearExpiracion(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);

  let mes = digits.slice(0, 2);
  const anio = digits.slice(2);

  if (mes.length === 1 && parseInt(mes, 10) > 1) {
    mes = "0" + mes;
  }

  if (mes.length === 2) {
    const m = parseInt(mes, 10);
    if (m < 1) mes = "01";
    else if (m > 12) mes = "12";
  }

  if (mes.length === 2 && anio.length > 0) return mes + "/" + anio;
  return mes;
}

export function generarClave(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";
  for (let i = 0; i < ORDER_CODE_LENGTH; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return "PED-" + result;
}

export function luhn(numero: string): boolean {
  const digits = numero.replace(/\D/g, "");
  if (digits.length === 0) return false;
  let sum = 0;
  let alternate = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alternate = !alternate;
  }
  return sum % 10 === 0;
}

export function validarExpiracion(expiracion: string): boolean {
  if (expiracion.length !== 5) return false;
  const [mm, aa] = expiracion.split("/");
  const mes = parseInt(mm, 10);
  const anio = 2000 + parseInt(aa, 10);
  if (mes < 1 || mes > 12) return false;
  const ahora = new Date();
  const anioActual = ahora.getFullYear();
  const mesActual = ahora.getMonth() + 1;
  if (anio < anioActual) return false;
  if (anio === anioActual && mes < mesActual) return false;
  return true;
}
