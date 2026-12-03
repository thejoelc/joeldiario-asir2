import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Syne, Manrope, JetBrains_Mono } from "next/font/google";
import Intro from "@/components/Intro";
import Effects from "@/components/Effects";
import NavMenu, { type MesMenu } from "@/components/NavMenu";
import { agruparPorMes, getSemanas } from "@/lib/semanas";
import "./globals.css";

const display = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--f-display" });
const body = Manrope({ subsets: ["latin"], variable: "--f-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono" });

export const metadata: Metadata = {
  title: {
    default: "Joel Caranqui · ASIR2",
    template: "%s · Joel Caranqui",
  },
  description:
    "Portafolio y diario semanal de Joel Caranqui, estudiante de 2º de ASIR: el reto Ethazi y lo que aprendo en clase.",
  // No indexar el sitio en buscadores
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#07060b",
};

// Se ejecuta antes de pintar. La intro solo se muestra en la portada y una única vez
// por navegador: quien entra directo a una semana (p. ej. un enlace compartido) va al contenido.
const introScript = `try{if(location.pathname!=='/'||localStorage.getItem('intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.intro='seen'}catch(e){document.documentElement.dataset.intro='seen'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Semanas escritas para el desplegable del menú
  const semanas = getSemanas();
  const escritas = semanas.filter((s) => s.estado === "publicado");
  const meses: MesMenu[] = agruparPorMes(escritas).map((g) => ({
    clave: g.clave,
    nombre: g.nombre,
    semanas: g.semanas.map(({ slug, numero, titulo }) => ({ slug, numero, titulo })),
  }));

  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <noscript>
          <style>{`.intro{display:none!important}[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}body{overflow:auto!important}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>

        <div className="bg" aria-hidden>
          <div className="bg-grid" />
          <div className="blob b1" />
          <div className="blob b2" />
          <div className="blob b3" />
          <div className="bg-noise" />
        </div>

        <Intro />
        <Effects />

        <header className="nav">
          <Link href="/" className="nav-logo" aria-label="Inicio">
            <span className="logo-mark">JC</span>
            <span className="logo-text">
              joel<span>.caranqui</span>
            </span>
          </Link>
          <NavMenu meses={meses} publicadas={escritas.length} total={semanas.length} />
          <span className="nav-status">
            <i /> 2º ASIR
          </span>
        </header>

        <main id="contenido">{children}</main>

        <footer className="footer">
          <div className="footer-big" aria-hidden>
            JOEL CARANQUI
          </div>
          <div className="footer-row">
            <span>Joel Alexander Caranqui Cancino · 2º ASIR</span>
            <nav className="footer-links" aria-label="Pie de página">
              <Link href="/">Inicio</Link>
              <Link href="/#sobre-mi">Sobre mí</Link>
              <Link href="/semanas">Archivo ({escritas.length}/{semanas.length})</Link>
              {escritas.at(-1) && (
                <Link href={`/semanas/${escritas.at(-1)!.slug}`}>
                  Última: Sem {String(escritas.at(-1)!.numero).padStart(2, "0")}
                </Link>
              )}
            </nav>
            <span className="mono">curso 2026 — 2027</span>
            <a href="#contenido" className="to-top">
              Volver arriba ↑
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
