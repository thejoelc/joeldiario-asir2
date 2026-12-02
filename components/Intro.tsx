"use client";

import { useEffect, useRef } from "react";

const NOMBRE = "JOEL CARANQUI";
const DURACION = 2200; // ms hasta que empieza la salida
const SALIDA = 650; // ms de la animación de salida

/** Marca la intro como vista y libera el scroll. */
function terminar() {
  try {
    sessionStorage.setItem("intro", "1");
  } catch {}
  document.documentElement.dataset.intro = "seen";
  window.dispatchEvent(new Event("intro:done"));
}

export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const cerrando = useRef(false);

  const cerrar = () => {
    if (cerrando.current) return;
    cerrando.current = true;
    document.documentElement.dataset.intro = "leaving";
    ref.current?.classList.add("intro--out");
    window.dispatchEvent(new Event("intro:leaving"));
    window.setTimeout(terminar, SALIDA);
  };

  useEffect(() => {
    if (document.documentElement.dataset.intro === "seen") return;
    skipRef.current?.focus({ preventScroll: true });
    const t = window.setTimeout(cerrar, DURACION);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        cerrar();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="intro" ref={ref} role="dialog" aria-modal="true" aria-label="Introducción">
      <div className="intro-grid" aria-hidden />
      <div className="intro-stage">
        <svg className="intro-scene" viewBox="0 0 420 300" aria-hidden>
          <defs>
            <linearGradient id="ig" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c4b5fd" />
              <stop offset=".55" stopColor="#818cf8" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
            <radialGradient id="glow" cx=".5" cy=".5" r=".5">
              <stop offset="0" stopColor="#60a5fa" stopOpacity=".55" />
              <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
            </radialGradient>
            <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          {/* luz de la pantalla */}
          <ellipse className="sc-glow" cx="270" cy="130" rx="150" ry="110" fill="url(#glow)" />

          {/* suelo */}
          <line className="draw" pathLength={1} x1="30" y1="280" x2="400" y2="280" stroke="url(#ig)" strokeWidth="2" strokeLinecap="round" opacity=".5" />

          {/* silla */}
          <path className="draw" pathLength={1} d="M80 118 L90 224 L156 224 M122 224 L122 272 M100 278 L144 278" fill="none" stroke="url(#ig)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" style={{ ["--dd" as string]: ".15s" }} />

          {/* mesa */}
          <path className="draw" pathLength={1} d="M168 194 L388 194 M372 194 L372 280 M186 194 L186 280" fill="none" stroke="url(#ig)" strokeWidth="5" strokeLinecap="round" style={{ ["--dd" as string]: ".3s" }} />

          {/* monitor */}
          <g className="monitor">
            <rect className="sc-screen-glow" x="236" y="80" width="134" height="88" rx="9" fill="#60a5fa" filter="url(#blur)" />
            <rect className="draw" pathLength={1} x="236" y="80" width="134" height="88" rx="9" fill="#0b0a14" stroke="url(#ig)" strokeWidth="3" style={{ ["--dd" as string]: ".45s" }} />
            <path className="draw" pathLength={1} d="M303 168 L303 186 M282 190 L324 190" fill="none" stroke="url(#ig)" strokeWidth="4" strokeLinecap="round" style={{ ["--dd" as string]: ".6s" }} />
            {[
              [70, 0],
              [44, 14],
              [88, 0],
              [56, 14],
              [34, 28],
              [78, 0],
            ].map(([w, x], i) => (
              <rect
                key={i}
                className="code"
                x={250 + x}
                y={94 + i * 11}
                width={w}
                height="5"
                rx="2.5"
                fill={i % 3 === 0 ? "#a78bfa" : i % 3 === 1 ? "#22d3ee" : "#60a5fa"}
                style={{ ["--i" as string]: i }}
              />
            ))}
            <rect className="caret" x="250" y="160" width="7" height="5" rx="1" fill="#e9e7ff" />
          </g>

          {/* teclado */}
          <rect className="draw" pathLength={1} x="222" y="186" width="56" height="6" rx="3" fill="none" stroke="url(#ig)" strokeWidth="3" style={{ ["--dd" as string]: ".7s" }} />

          {/* persona */}
          <g className="persona">
            {/* piernas */}
            <path className="draw limb" pathLength={1} d="M124 212 L184 214 L182 270 L204 272" fill="none" stroke="url(#ig)" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" style={{ ["--dd" as string]: ".8s" }} />
            {/* torso */}
            <path className="draw limb" pathLength={1} d="M134 142 Q124 178 124 212" fill="none" stroke="url(#ig)" strokeWidth="24" strokeLinecap="round" style={{ ["--dd" as string]: ".9s" }} />
            {/* cabeza */}
            <g className="cabeza">
              <circle className="draw head" pathLength={1} cx="144" cy="110" r="17" fill="none" stroke="url(#ig)" strokeWidth="4" style={{ ["--dd" as string]: "1s" }} />
              <path className="draw" pathLength={1} d="M128 104 Q140 86 160 100" fill="none" stroke="url(#ig)" strokeWidth="6" strokeLinecap="round" style={{ ["--dd" as string]: "1.1s" }} />
            </g>
            {/* brazo tecleando */}
            <g className="brazo">
              <path className="draw limb" pathLength={1} d="M138 150 L168 178 L216 184" fill="none" stroke="url(#ig)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" style={{ ["--dd" as string]: "1.1s" }} />
            </g>
          </g>
        </svg>

        <p className="intro-cmd" aria-hidden>
          <span className="intro-prompt">joel@asir2:~$</span> <span className="intro-typed">./portafolio --start</span>
        </p>

        <h1 className="intro-name" aria-label={NOMBRE}>
          {NOMBRE.split(" ").map((palabra, w, todas) => {
            const offset = todas.slice(0, w).join(" ").length + (w ? 1 : 0);
            return (
              <span key={w} className="word" aria-hidden>
                {palabra.split("").map((c, i) => (
                  <span key={i} className="ch" style={{ ["--i" as string]: offset + i }}>
                    {c}
                  </span>
                ))}
              </span>
            );
          })}
        </h1>
        <div className="intro-badge">
          <span>ASIR2</span>
        </div>
      </div>

      <button ref={skipRef} className="intro-skip" type="button" onClick={cerrar}>
        Saltar intro <kbd>Esc</kbd>
      </button>
      <div className="intro-bar" aria-hidden />
    </div>
  );
}
