import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";

export type Estado = "publicado" | "pendiente";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface Semana {
  slug: string;
  numero: number;
  titulo: string;
  inicio: string; // ISO
  fin: string; // ISO
  estado: Estado;
  resumen: string;
  etiquetas: string[];
  lecturaMin: number;
}

export interface SemanaCompleta extends Semana {
  html: string;
  toc: TocItem[];
}

const DIR = path.join(process.cwd(), "content", "semanas");
const DIA_MS = 86_400_000;

const fmtMes = new Intl.DateTimeFormat("es-ES", { month: "long", timeZone: "UTC" });

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function renderMarkdown(content: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const usedIds = new Map<string, number>();
  const instance = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const innerHtml = this.parser.parseInline(tokens);
        const plainText = innerHtml.replace(/<[^>]+>/g, "").trim();
        if (depth === 2 || depth === 3) {
          const base = slugifyHeading(plainText) || `seccion-${toc.length + 1}`;
          const count = usedIds.get(base) ?? 0;
          usedIds.set(base, count + 1);
          const id = count === 0 ? base : `${base}-${count + 1}`;
          toc.push({ id, text: plainText, level: depth });
          return `<h${depth} id="${id}">${innerHtml}</h${depth}>\n`;
        }
        return `<h${depth}>${innerHtml}</h${depth}>\n`;
      },
    },
  });

  const html = instance.parse(content, { async: false }) as string;
  return { html, toc };
}

function toDate(valor: unknown, archivo: string): Date {
  const d = valor instanceof Date ? valor : new Date(String(valor));
  if (Number.isNaN(d.getTime())) {
    throw new Error(`[${archivo}] La "fecha" no es válida. Usa el formato AAAA-MM-DD.`);
  }
  return d;
}

function leer(archivo: string) {
  const raw = fs.readFileSync(path.join(DIR, archivo), "utf8");
  const { data, content } = matter(raw);
  const inicio = toDate(data.fecha, archivo);
  const fin = new Date(inicio.getTime() + 4 * DIA_MS); // lunes → viernes
  const numero = Number(data.semana);
  const palabras = content.trim() ? content.trim().split(/\s+/).length : 0;

  const meta: Semana = {
    slug: archivo.replace(/\.md$/, ""),
    numero,
    titulo: data.titulo ? String(data.titulo) : `Semana ${numero}`,
    inicio: inicio.toISOString(),
    fin: fin.toISOString(),
    estado: data.estado === "publicado" ? "publicado" : "pendiente",
    resumen: data.resumen ? String(data.resumen) : "",
    etiquetas: Array.isArray(data.etiquetas) ? data.etiquetas.map(String) : [],
    lecturaMin: Math.max(1, Math.round(palabras / 180)),
  };
  return { meta, content };
}

export function getSemanas(): Semana[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => leer(f).meta)
    .sort((a, b) => a.inicio.localeCompare(b.inicio));
}

export function getPublicadas(): Semana[] {
  return getSemanas().filter((s) => s.estado === "publicado");
}

export function getSemana(slug: string): SemanaCompleta | null {
  if (!/^[\w-]+$/.test(slug)) return null;
  const archivo = `${slug}.md`;
  if (!fs.existsSync(path.join(DIR, archivo))) return null;
  const { meta, content } = leer(archivo);
  if (meta.estado !== "publicado") return null;
  const { html, toc } = renderMarkdown(content);
  return { ...meta, html, toc };
}

export interface GrupoMes {
  clave: string;
  nombre: string;
  anio: number;
  semanas: Semana[];
}

export function agruparPorMes(semanas: Semana[]): GrupoMes[] {
  const grupos = new Map<string, GrupoMes>();
  for (const s of semanas) {
    const d = new Date(s.inicio);
    const clave = `${d.getUTCFullYear()}-${d.getUTCMonth()}`;
    if (!grupos.has(clave)) {
      grupos.set(clave, { clave, nombre: fmtMes.format(d), anio: d.getUTCFullYear(), semanas: [] });
    }
    grupos.get(clave)!.semanas.push(s);
  }
  return [...grupos.values()];
}

export { pad, rango, fechaLarga } from "./formato";
