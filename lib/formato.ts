// Funciones de formato sin dependencias de Node: se pueden usar en el cliente.
import type { Semana } from "./semanas";

const fmtDia = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", timeZone: "UTC" });
const fmtLargo = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const pad = (n: number) => String(n).padStart(2, "0");

export function rango(s: Pick<Semana, "inicio" | "fin">) {
  return `${fmtDia.format(new Date(s.inicio))} – ${fmtDia.format(new Date(s.fin))}`;
}

export function fechaLarga(iso: string) {
  return fmtLargo.format(new Date(iso));
}
