"use client";

import { useEffect, useState } from "react";

/**
 * Mejora los bloques de código (botón de copiar) e imágenes (lightbox al hacer clic)
 * dentro de `.prose` en las entradas semanales.
 */
export default function ProseEnhancer() {
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const prose = document.querySelector(".prose");
    if (!prose) return;

    const cleanups: (() => void)[] = [];

    prose.querySelectorAll("pre").forEach((pre) => {
      if (pre.querySelector(".copy-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn mono";
      btn.textContent = "Copiar";
      const onCopy = async () => {
        const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "Copiado ✓";
          btn.classList.add("copied");
          window.setTimeout(() => {
            btn.textContent = "Copiar";
            btn.classList.remove("copied");
          }, 1600);
        } catch {
          btn.textContent = "Error";
        }
      };
      btn.addEventListener("click", onCopy);
      pre.appendChild(btn);
      cleanups.push(() => {
        btn.removeEventListener("click", onCopy);
        btn.remove();
      });
    });

    prose.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
      img.style.cursor = "zoom-in";
      const onZoom = () => setLightboxSrc({ src: img.src, alt: img.alt || "Imagen de la semana" });
      img.addEventListener("click", onZoom);
      cleanups.push(() => img.removeEventListener("click", onZoom));
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxSrc(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxSrc]);

  if (!lightboxSrc) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={lightboxSrc.alt}
      onClick={() => setLightboxSrc(null)}
    >
      <button type="button" className="lightbox-close mono" onClick={() => setLightboxSrc(null)}>
        Cerrar [Esc]
      </button>
      <img src={lightboxSrc.src} alt={lightboxSrc.alt} onClick={(e) => e.stopPropagation()} />
    </div>
  );
}
