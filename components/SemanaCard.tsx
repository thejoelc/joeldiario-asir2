import Link from "next/link";
import { pad, rango } from "@/lib/formato";
import type { Semana } from "@/lib/semanas";

export default function SemanaCard({ s, destacada = false }: { s: Semana; destacada?: boolean }) {
  const publicada = s.estado === "publicado";
  const contenido = (
    <>
      <div className="card-top">
        <span className="card-num">
          {destacada ? `ÚLTIMA · SEM ${pad(s.numero)}` : `SEM ${pad(s.numero)}`}
        </span>
        <span className="card-date mono">
          {rango(s)}
          {publicada ? ` · ${s.lecturaMin} min` : ""}
        </span>
      </div>
      <h3 className="card-title">{publicada ? s.titulo : `Semana ${s.numero}`}</h3>
      {publicada ? (
        <>
          {s.resumen && <p className="card-text">{s.resumen}</p>}
          <div className="card-foot">
            <ul className="tags">
              {s.etiquetas.slice(0, destacada ? 4 : 2).map((t) => (
                <li key={t}>#{t}</li>
              ))}
            </ul>
            <span className="card-arrow" aria-hidden>
              →
            </span>
          </div>
        </>
      ) : (
        <p className="card-text card-pending-text">
          <span className="mono">// pendiente de escribir</span>
        </p>
      )}
    </>
  );

  if (!publicada) {
    return <div className="card card--pendiente">{contenido}</div>;
  }
  return (
    <Link href={`/semanas/${s.slug}`} className={`card glass spot ${destacada ? "card--featured" : ""}`} data-tilt>
      {contenido}
    </Link>
  );
}
