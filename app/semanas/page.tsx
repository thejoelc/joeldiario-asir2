import type { Metadata } from "next";
import Progreso from "@/components/Progreso";
import SemanaCard from "@/components/SemanaCard";
import { agruparPorMes, getSemanas } from "@/lib/semanas";

export const metadata: Metadata = {
  title: "Semanas",
  description: "Todas las semanas del curso: el progreso del reto Ethazi y lo que hacemos en clase.",
};

export default function SemanasPage() {
  const semanas = getSemanas();
  const escritas = semanas.filter((s) => s.estado === "publicado");
  const pendientes = semanas.filter((s) => s.estado === "pendiente");
  const mesesPublicados = agruparPorMes(escritas);

  return (
    <section className="section archivo">
      <header className="section-head">
        <span className="kicker" data-in style={{ ["--d" as string]: "0s" }}>
          Diario · curso 2026–2027
        </span>
        <h1 className="section-title" data-in style={{ ["--d" as string]: ".08s" }}>
          Todas las <span className="grad-text">semanas</span>
        </h1>
        <p className="section-lead" data-in style={{ ["--d" as string]: ".16s" }}>
          El diario completo, semana a semana: cómo avanza el reto Ethazi y lo que hacemos en clase.
        </p>

        {mesesPublicados.length > 1 && (
          <nav className="meses-jump" aria-label="Saltar a mes" data-in style={{ ["--d" as string]: ".22s" }}>
            {mesesPublicados.map((g) => (
              <a key={g.clave} href={`#mes-${g.clave}`} className="mono">
                {g.nombre} <span>({g.semanas.length})</span>
              </a>
            ))}
          </nav>
        )}
      </header>

      <Progreso publicadas={escritas.length} total={semanas.length} />

      <div className="timeline">
        {mesesPublicados.map((g) => (
          <div className="mes" key={g.clave} id={`mes-${g.clave}`}>
            <div className="mes-label" data-reveal>
              <span className="mes-nombre">{g.nombre}</span>
              <span className="mes-anio mono">{g.anio}</span>
            </div>
            <ol className="cards">
              {g.semanas.map((s, i) => (
                <li key={s.slug} data-reveal style={{ ["--d" as string]: `${(i % 4) * 0.05}s` }}>
                  <SemanaCard s={s} />
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      {pendientes.length > 0 && (
        <details className="pendientes-box" data-reveal>
          <summary className="pendientes-summary">
            <span>
              <strong className="mono">// calendario previsto</strong>
              <small>
                {pendientes.length} {pendientes.length === 1 ? "semana pendiente" : "semanas pendientes"} de escribir
              </small>
            </span>
            <span className="pendientes-toggle mono" aria-hidden>
              Mostrar / ocultar
            </span>
          </summary>
          <div className="pendientes-body">
            <ol className="cards">
              {pendientes.map((s) => (
                <li key={s.slug}>
                  <SemanaCard s={s} />
                </li>
              ))}
            </ol>
          </div>
        </details>
      )}
    </section>
  );
}
