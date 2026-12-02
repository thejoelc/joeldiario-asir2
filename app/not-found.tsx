import Link from "next/link";

export default function NotFound() {
  return (
    <section className="notfound">
      <p className="mono">error 404 · host unreachable</p>
      <h1 className="grad-text">404</h1>
      <p>Esta página no existe… o esa semana todavía no está escrita.</p>
      <Link href="/" className="btn">
        Volver al inicio
      </Link>
    </section>
  );
}
