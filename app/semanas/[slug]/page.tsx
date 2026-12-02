import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProseEnhancer from "@/components/ProseEnhancer";
import { fechaLarga, getPublicadas, getSemana, pad } from "@/lib/semanas";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublicadas().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getSemana(slug);
  if (!s) return {};
  return { title: `Semana ${s.numero} · ${s.titulo}`, description: s.resumen || undefined };
}

export default async function SemanaPage({ params }: Props) {
  const { slug } = await params;
  const s = getSemana(slug);
  if (!s) notFound();

  const publicadas = getPublicadas();
  const idx = publicadas.findIndex((p) => p.slug === s.slug);
  const anterior = publicadas[idx - 1];
  const siguiente = publicadas[idx + 1];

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
          Semana {s.numero} · {fechaLarga(s.inicio)} — {fechaLarga(s.fin)} · {s.lecturaMin} min de lectura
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
          <ul className="tags" data-in style={{ ["--d" as string]: ".24s" }}>
            {s.etiquetas.map((t) => (
              <li key={t}>#{t}</li>
            ))}
          </ul>
        )}
      </header>

      <div className="entrada-grid">
        <div className="entrada-main">
          <div className="prose glass" data-reveal dangerouslySetInnerHTML={{ __html: s.html }} />
          <ProseEnhancer />
        </div>

        <aside className="entrada-aside" aria-label="Detalles de la semana" data-reveal>
          <div className="aside-card glass">
            <span className="aside-kicker mono">ficha de entrada</span>
            <dl className="aside-meta">
              <div>
                <dt className="mono">Semana</dt>
                <dd>{pad(s.numero)} / {String(publicadas.length).padStart(2, "0")} escritas</dd>
              </div>
              <div>
                <dt className="mono">Periodo</dt>
                <dd>{fechaLarga(s.inicio)}</dd>
              </div>
              <div>
                <dt className="mono">Lectura</dt>
                <dd>{s.lecturaMin} min</dd>
              </div>
            </dl>

            {s.etiquetas.length > 0 && (
              <div className="aside-block">
                <span className="aside-kicker mono">etiquetas</span>
                <ul className="tags">
                  {s.etiquetas.map((t) => (
                    <li key={t}>#{t}</li>
                  ))}
                </ul>
              </div>
            )}

            {s.toc.length > 0 && (
              <nav className="aside-block entrada-toc" aria-label="Índice de la semana">
                <span className="aside-kicker mono">en esta semana</span>
                <ul>
                  {s.toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? "is-sub" : ""}>
                      <a href={`#${item.id}`}>{item.text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div className="aside-block aside-links">
              <Link href="/semanas" className="mono">
                ← Índice de semanas
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <nav className="entrada-nav" aria-label="Otras semanas">
        {anterior ? (
          <Link href={`/semanas/${anterior.slug}`} className="nav-card glass spot" data-tilt>
            <span className="mono">← semana {pad(anterior.numero)}</span>
            <strong>{anterior.titulo}</strong>
          </Link>
        ) : (
          <span />
        )}
        {siguiente ? (
          <Link href={`/semanas/${siguiente.slug}`} className="nav-card glass spot next" data-tilt>
            <span className="mono">semana {pad(siguiente.numero)} →</span>
            <strong>{siguiente.titulo}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
