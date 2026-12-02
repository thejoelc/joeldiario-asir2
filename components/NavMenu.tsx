"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type MesMenu = {
  clave: string;
  nombre: string;
  semanas: { slug: string; numero: number; titulo: string }[];
};

type Props = {
  meses: MesMenu[];
  publicadas: number;
  total: number;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function NavMenu({ meses, publicadas, total }: Props) {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const cierre = useRef<number | undefined>(undefined);
  const enSemanas = ruta.startsWith("/semanas");

  // se cierra al navegar
  useEffect(() => setAbierto(false), [ruta]);

  // Esc y clic fuera
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    const onClick = (e: PointerEvent) => {
      if (!raiz.current?.contains(e.target as Node)) setAbierto(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onClick);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onClick);
    };
  }, [abierto]);

  // en escritorio también se abre al pasar el ratón
  const hover = (abrir: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(cierre.current);
    if (abrir) setAbierto(true);
    else cierre.current = window.setTimeout(() => setAbierto(false), 180);
  };

  return (
    <nav className="nav-links" aria-label="Principal">
      <Link href="/" className="nav-home" aria-current={ruta === "/" ? "page" : undefined}>
        Inicio
      </Link>
      <Link href="/#sobre-mi">Sobre mí</Link>

      <div className="menu" ref={raiz} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={abierto}
          aria-controls="menu-semanas"
          aria-current={enSemanas ? "page" : undefined}
          onClick={() => setAbierto((v) => !v)}
        >
          Semanas
          <svg viewBox="0 0 12 12" aria-hidden>
            <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        <div className="menu-panel" id="menu-semanas" data-open={abierto || undefined}>
          <div className="menu-cols">
            {meses.map((m) => (
              <div className="menu-mes" key={m.clave}>
                <p className="menu-mes-nombre">{m.nombre}</p>
                <ul>
                  {m.semanas.map((s) => {
                    const actual = ruta === `/semanas/${s.slug}`;
                    return (
                      <li key={s.slug}>
                        <Link href={`/semanas/${s.slug}`} aria-current={actual ? "page" : undefined} tabIndex={abierto ? 0 : -1}>
                          <span className="mono">{pad(s.numero)}</span>
                          {s.titulo}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <Link href="/semanas" className="menu-all" tabIndex={abierto ? 0 : -1}>
            <span className="mono">
              {publicadas}/{total} escritas
            </span>
            Ver todas las semanas →
          </Link>
        </div>
      </div>
    </nav>
  );
}
