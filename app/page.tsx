import Link from "next/link";
import Avatar from "@/components/Avatar";
import Progreso from "@/components/Progreso";
import SemanaCard from "@/components/SemanaCard";
import TerminalHero from "@/components/TerminalHero";
import { getSemanas, rango, type Semana } from "@/lib/semanas";

const SOBRE_MI =
  "Buenas. Soy Joel, tengo 22 años y ahora mismo estoy a tope con el segundo año del grado superior de Administración de Sistemas Informáticos en Red. Como ya vengo de DAW, ya tengo un poco de práctica con la programación y el código, así que ahora me toca pelearme un poco con redes, sistemas, servidores…";

/** Filas de la ficha técnica. */
const FICHA = (publicadas: number, total: number, ultima?: Semana): [string, React.ReactNode][] => [
  ["Usuario", "Joel Alexander Caranqui Cancino"],
  ["Edad", "22 años"],
  ["Curso", "2º ASIR · Sistemas y Redes"],
  ["Origen", "DAW · programación y código"],
  ["Foco", "redes · sistemas · servidores"],
  ["Reto", "Ethazi · Reto 3 presentado"],
  ["Diario", `${publicadas}/${total} semanas escritas`],
  ...(ultima ? ([["Última", `Semana ${ultima.numero} · ${ultima.titulo}`]] as [string, string][]) : []),
];

const ASIGNATURAS = [
  {
    sigla: "SRI",
    nombre: "Servicios de Red e Internet",
    foco: "VLANs, DMZ, DNS/DHCP, OpenVPN, Packet Tracer",
    estado: "en-curso" as const,
  },
  {
    sigla: "IAW",
    nombre: "Implantación de Aplicaciones Web",
    foco: "Web del reto subida a hosting, rutas y Nginx",
    estado: "en-curso" as const,
  },
  {
    sigla: "ASO",
    nombre: "Administración de S.O.",
    foco: "Samba, NAS, Nagios, GLPI y acceso SSH",
    estado: "en-curso" as const,
  },
  {
    sigla: "SAD",
    nombre: "Seguridad y Alta Disponibilidad",
    foco: "Aislamiento por zonas, VPN y refuerzo técnico",
    estado: "reforzar" as const,
  },
  {
    sigla: "GBD",
    nombre: "Gestión de Bases de Datos",
    foco: "MySQL interno y refuerzo de consultas/gestión",
    estado: "reforzar" as const,
  },
  {
    sigla: "FH",
    nombre: "Fundamentos de Hardware",
    foco: "Dimensionamiento de equipos, servidores y repaso",
    estado: "reforzar" as const,
  },
];

const d = (s: string) => ({ ["--d" as string]: s });

export default function Home() {
  const semanas = getSemanas();
  const escritas = semanas.filter((s) => s.estado === "publicado");
  const publicadas = escritas.length;
  const ultima = escritas.at(-1);
  const anteriores = escritas.slice(-3, -1).reverse();
  const termSemanas = escritas.map((s) => ({
    slug: s.slug,
    numero: s.numero,
    titulo: s.titulo,
    rangoTexto: rango(s),
  }));

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="hero spot" id="inicio">
        <p className="eyebrow" data-in style={d(".04s")}>
          <span className="pulse" /> Portafolio · Diario de curso 2026–2027
        </p>

        <h1 className="hero-title">
          <span className="hero-line" data-in style={d(".1s")}>
            Joel
          </span>
          <span className="hero-line grad-text" data-in style={d(".18s")}>
            Caranqui
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-sub" data-in style={d(".26s")}>
            Estudiante de 2º de <strong>Administración de Sistemas Informáticos en Red</strong>. Aquí apunto
            semana a semana cómo avanza el <strong>reto Ethazi</strong> y lo que voy aprendiendo en clase.
          </p>

          <TerminalHero publicadas={termSemanas} total={semanas.length} />
        </div>

        <a href="#sobre-mi" className="scroll-hint" data-in style={d(".5s")}>
          <span>scroll</span>
          <i />
        </a>
      </section>

      {/* ───────── SOBRE MÍ (BENTO) ───────── */}
      <section className="section about" id="sobre-mi">
        <header className="section-head" data-reveal>
          <span className="kicker">01 — Perfil & Módulos</span>
          <h2 className="section-title">
            Sobre <span className="grad-text">mí</span>
          </h2>
        </header>

        <div className="bento">
          <article className="bento-card bento-bio glass spot" data-reveal>
            <div className="bento-head">
              <span className="mono">sys.profile // joel@asir2</span>
              <span className="bento-badge mono">DAW → ASIR2</span>
            </div>
            <div className="bento-profile">
              <div className="fetch-avatar">
                <Avatar />
              </div>
              <div className="bento-profile-copy">
                <p className="fetch-host">
                  <span className="grad-text">joel</span>@<span className="grad-text">asir2</span>
                </p>
                <p className="fetch-text">{SOBRE_MI}</p>
              </div>
            </div>
          </article>

          <aside className="bento-card bento-specs glass spot" data-reveal style={d(".08s")}>
            <div className="bento-head">
              <span className="mono">host.specs</span>
              <span className="mono spec-online">online</span>
            </div>
            <dl className="specs-list">
              {FICHA(publicadas, semanas.length, ultima).map(([k, v]) => (
                <div key={k} className="specs-row">
                  <dt className="mono">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="bento-card bento-modulos glass" data-reveal style={d(".14s")}>
            <div className="bento-head">
              <span className="mono">módulos 2º asir · balance tras reto 3</span>
              <span className="mono modulos-reto">Reto 3 · Empresa IT</span>
            </div>
            <ul className="modulos-grid">
              {ASIGNATURAS.map((a) => (
                <li key={a.sigla} className={`modulo-card spot ${a.estado === "reforzar" ? "is-warn" : ""}`}>
                  <div className="modulo-top">
                    <span className="modulo-sigla mono">{a.sigla}</span>
                    <span className={`modulo-pill mono ${a.estado === "reforzar" ? "warn" : "ok"}`}>
                      {a.estado === "reforzar" ? "a reforzar" : "al día"}
                    </span>
                  </div>
                  <strong>{a.nombre}</strong>
                  <p>{a.foco}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden>
        <span className="mono">SYS.LOG // 2026–2027</span>
      </div>

      {/* ───────── DIARIO (adelanto) ───────── */}
      <section className="section diario" id="diario">
        <header className="section-head" data-reveal>
          <span className="kicker">02 — Diario</span>
          <h2 className="section-title">
            Semana a <span className="grad-text">semana</span>
          </h2>
          <p className="section-lead">
            Cómo avanza el reto Ethazi y lo que hacemos en clase, contado cada semana del curso.
          </p>
        </header>

        <Progreso publicadas={publicadas} total={semanas.length} />

        <div className="ultimas-head" data-reveal>
          <h3 className="mono">últimas entradas</h3>
        </div>

        <div className="ultimas-layout">
          {ultima && (
            <div className="ultima-destacada" data-reveal>
              <SemanaCard s={ultima} destacada />
            </div>
          )}

          {anteriores.length > 0 && (
            <ol className="cards cards--ultimas">
              {anteriores.map((s, i) => (
                <li key={s.slug} data-reveal style={d(`${(i + 1) * 0.08}s`)}>
                  <SemanaCard s={s} />
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="ver-todas" data-reveal>
          <Link href="/semanas" className="btn-big spot">
            <span>
              Ver las {semanas.length} semanas
              <small className="mono">archivo completo · orden cronológico por meses</small>
            </span>
            <i aria-hidden>→</i>
          </Link>
        </div>
      </section>
    </>
  );
}
