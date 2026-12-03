"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Efectos globales: halo ambiental de puntero bajo demanda, spotlight en tarjetas,
 * barra de progreso de lectura, aparición al hacer scroll y tilt 3D suave.
 */
export default function Effects() {
  const pathname = usePathname();

  // Efectos que viven toda la sesión
  useEffect(() => {
    const root = document.documentElement;
    const ring = document.querySelector<HTMLElement>(".cursor-ring");
    const fino = matchMedia("(pointer: fine)").matches;
    const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my,
      raf = 0;

    const loop = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;

      if (Math.abs(mx - rx) > 0.25 || Math.abs(my - ry) > 0.25) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const t = e.target as Element | null;
      root.classList.toggle("cursor-hover", !!t?.closest?.("a, button, [data-tilt], input"));
      const spot = t?.closest?.<HTMLElement>(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${mx - r.left}px`);
        spot.style.setProperty("--my", `${my - r.top}px`);
      }
      root.style.setProperty("--px", (mx / innerWidth - 0.5).toFixed(3));
      root.style.setProperty("--py", (my / innerHeight - 0.5).toFixed(3));

      if (fino && !reducido && !raf) {
        raf = requestAnimationFrame(loop);
      }
    };

    const onScroll = () => {
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll", max > 0 ? (scrollY / max).toFixed(4) : "0");
      root.classList.toggle("scrolled", scrollY > 40);
    };

    if (fino && !reducido) {
      root.classList.add("has-cursor");
    }
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    const primer = requestAnimationFrame(onScroll);

    return () => {
      cancelAnimationFrame(primer);
      if (raf) cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  // Efectos que dependen de los elementos de cada página
  useEffect(() => {
    const limpiar: (() => void)[] = [];
    const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
    limpiar.push(() => io.disconnect());

    if (!reducido && matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
        };
        const leave = () => (el.style.transform = "");
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        limpiar.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    window.dispatchEvent(new Event("scroll"));
    return () => limpiar.forEach((f) => f());
  }, [pathname]);

  return (
    <>
      <div className="cursor-ring" aria-hidden />
      <div className="read-progress" aria-hidden />
    </>
  );
}
