export default function Progreso({ publicadas, total }: { publicadas: number; total: number }) {
  const pct = total ? Math.round((publicadas / total) * 100) : 0;
  const pendientes = Math.max(0, total - publicadas);
  return (
    <div className="progress glass" data-reveal>
      <div className="progress-info">
        <span className="mono">progreso del curso · {pct}%</span>
        <span>
          <strong>{publicadas}</strong> de {total} semanas{" "}
          <span className="progress-sub mono">({pendientes} pendientes)</span>
        </span>
      </div>
      <div className="progress-track" role="progressbar" aria-label="Progreso del curso" aria-valuetext={`${publicadas} de ${total} semanas`} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ ["--pct" as string]: `${pct}%` }} />
      </div>
      <div className="progress-milestones mono">
        <span className={publicadas >= 10 ? "done" : ""}>✓ Reto 3 · Empresa IT (sem 01–10)</span>
        <span>Siguiente fase · Despliegue real</span>
      </div>
    </div>
  );
}
