import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProseEnhancer from "@/components/ProseEnhancer";
import { getPublicadas, getSemana, getSemanas, pad, rango } from "@/lib/semanas";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublicadas().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getSemana(slug);
  if (!s) return {};
  return { title: `Semana ${pad(s.numero)} · ${s.titulo}`, description: s.resumen || undefined };
}

export default async function SemanaPage({ params }: Props) {
  const { slug } = await params;
  const s = getSemana(slug);
  if (!s) notFound();

  const todas = getSemanas();
  const publicadas = todas.filter((p) => p.estado === "publicado");
  const idx = publicadas.findIndex((p) => p.slug === s.slug);
  const anterior = publicadas[idx - 1];
  const siguiente = publicadas[idx + 1];
  // Si no hay una semana escrita después, se anuncia la próxima del calendario previsto.
  const prevista = siguiente ? undefined : todas.find((p) => p.estado === "pendiente" && p.inicio > s.inicio);
  const anio = new Date(s.fin).getUTCFullYear();
  const secciones = s.toc.filter((item) => item.level === 2);

  return (
    <article className="entrada">
      <header className="entrada-head spot">
        <Link href="/semanas" className="back" data-in style={{ ["--d" as string]: "0s" }}>
          ← Todas las semanas
        </Link>
        <div className="entrada-num" aria-hidden>
          {pad(s.numero)}
        </div>
        <p className="kicker" data-in style={{ ["--d" as string]: ".06s" }}>
          Semana {pad(s.numero)} de {todas.length} · {rango(s)} {anio}
        </p>
        <h1 className="entrada-title" data-in style={{ ["--d" as string]: ".12s" }}>
          {s.titulo}
        </h1>
        {s.resumen && (
          <p className="entrada-lead" data-in style={{ ["--d" as string]: ".18s" }}>
            {s.resumen}
          </p>
        )}
        {s.etiquetas.length > 0 && (
          <ul className="tags" aria-label="Etiquetas" data-in style={{ ["--d" as string]: ".24s" }}>
            {s.etiquetas.map((t) => (
              <li key={t}>#{t}</li>
            ))}
          </ul>
        )}
      </header>

      {secciones.length > 1 && (
        <nav className="entrada-toc" aria-label="Índice de la semana" data-in style={{ ["--d" as string]: ".3s" }}>
          <span className="mono">en esta semana</span>
          <ul>
            {secciones.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="entrada-main">
        <div className="prose glass" data-reveal dangerouslySetInnerHTML={{ __html: s.html }} />
        <ProseEnhancer />
      </div>

      <nav className="entrada-nav" aria-label="Otras semanas">
        {anterior ? (
          <Link href={`/semanas/${anterior.slug}`} className="nav-card glass spot" rel="prev" data-tilt>
            <span className="mono">← semana {pad(anterior.numero)}</span>
            <strong>{anterior.titulo}</strong>
          </Link>
        ) : (
          <div className="nav-card nav-card--hito">
            <span className="mono">inicio del diario</span>
            <strong>Aquí empieza el curso</strong>
          </div>
        )}
        {siguiente ? (
          <Link href={`/semanas/${siguiente.slug}`} className="nav-card glass spot next" rel="next" data-tilt>
            <span className="mono">semana {pad(siguiente.numero)} →</span>
            <strong>{siguiente.titulo}</strong>
          </Link>
        ) : prevista ? (
          <div className="nav-card nav-card--hito next">
            <span className="mono">semana {pad(prevista.numero)} · pendiente</span>
            <strong>Prevista: {rango(prevista)}</strong>
          </div>
        ) : (
          <div className="nav-card nav-card--hito next">
            <span className="mono">fin del calendario</span>
            <strong>Última semana del diario</strong>
          </div>
        )}
      </nav>
    </article>
  );
}
