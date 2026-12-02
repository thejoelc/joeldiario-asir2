/**
 * Avatar de Joel: retrato en línea con el mismo trazo degradado que la intro.
 * Visor con código, sudadera con el monograma y una pequeña red de nodos
 * (router, switch, servidores) conectada a él, con paquetes viajando.
 */

// nodos de la red alrededor de la cabeza: [x, y, etiqueta]
const NODOS: [number, number, string][] = [
  [38, 62, "rt"],
  [200, 52, "sw"],
  [216, 128, "srv"],
  [26, 140, "vpn"],
];
const DESTINO: [number, number] = [120, 104]; // centro del visor

export default function Avatar() {
  return (
    <svg className="avatar" viewBox="0 0 240 240" role="img" aria-label="Avatar de Joel">
      <defs>
        <linearGradient id="av-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset=".55" stopColor="#818cf8" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="av-hair" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
        <radialGradient id="av-bg" cx=".5" cy=".42" r=".6">
          <stop offset="0" stopColor="#1e1a3a" />
          <stop offset="1" stopColor="#0a0912" />
        </radialGradient>
        <clipPath id="av-clip">
          <circle cx="120" cy="120" r="104" />
        </clipPath>
        <clipPath id="av-visor">
          <rect x="93" y="95" width="54" height="19" rx="9.5" />
        </clipPath>
      </defs>

      {/* anillo tipo radar */}
      <g className="av-ring">
        <circle cx="120" cy="120" r="114" fill="none" stroke="url(#av-g)" strokeWidth="1.5" strokeDasharray="2 7" opacity=".7" />
        <path d="M120 6 A114 114 0 0 1 228 86" fill="none" stroke="url(#av-g)" strokeWidth="3" strokeLinecap="round" />
      </g>

      <circle cx="120" cy="120" r="104" fill="url(#av-bg)" />

      <g clipPath="url(#av-clip)">
        {/* rejilla de fondo */}
        <g stroke="#818cf8" strokeOpacity=".08">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`h${i}`} x1="0" x2="240" y1={20 + i * 20} y2={20 + i * 20} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`v${i}`} y1="0" y2="240" x1={20 + i * 20} x2={20 + i * 20} />
          ))}
        </g>

        {/* enlaces de red con paquetes */}
        {NODOS.map(([x, y], i) => {
          const d = `M${x} ${y} L${DESTINO[0]} ${DESTINO[1]}`;
          return (
            <g key={i}>
              <path d={d} stroke="url(#av-g)" strokeWidth="1" strokeDasharray="3 4" opacity=".45" />
              <circle r="2.4" fill="#22d3ee">
                <animateMotion dur={`${2.2 + i * 0.5}s`} repeatCount="indefinite" path={d} begin={`${i * 0.4}s`} />
                <animate attributeName="opacity" values="0;1;1;0" dur={`${2.2 + i * 0.5}s`} repeatCount="indefinite" begin={`${i * 0.4}s`} />
              </circle>
            </g>
          );
        })}

        {/* capucha y cuerpo */}
        <path d="M44 250 Q46 186 92 172 Q120 196 148 172 Q194 186 196 250 Z" fill="#15122a" stroke="url(#av-g)" strokeWidth="2.5" />
        <path d="M92 172 Q120 204 148 172" fill="none" stroke="url(#av-g)" strokeWidth="2" opacity=".6" />
        <path d="M110 186 L106 214 M130 186 L134 214" stroke="url(#av-g)" strokeWidth="2" strokeLinecap="round" opacity=".7" />
        <circle cx="106" cy="216" r="2.5" fill="#a78bfa" />
        <circle cx="134" cy="216" r="2.5" fill="#22d3ee" />
        {/* monograma en el pecho */}
        <text x="152" y="204" textAnchor="middle" fontFamily="var(--f-display), sans-serif" fontWeight="800" fontSize="11" fill="url(#av-g)" opacity=".9">
          JC
        </text>

        {/* cuello */}
        <path d="M108 146 L108 170 Q120 178 132 170 L132 146" fill="#1b1733" stroke="url(#av-g)" strokeWidth="2" />

        {/* cabeza */}
        <path d="M86 102 Q86 60 120 58 Q154 60 154 102 Q154 138 133 150 Q120 156 107 150 Q86 138 86 102 Z" fill="#1b1733" stroke="url(#av-g)" strokeWidth="2.5" />
        {/* orejas */}
        <path d="M86 100 Q78 102 80 112 Q82 120 88 118" fill="#1b1733" stroke="url(#av-g)" strokeWidth="2" />
        <path d="M154 100 Q162 102 160 112 Q158 120 152 118" fill="#1b1733" stroke="url(#av-g)" strokeWidth="2" />

        {/* pelo: mechones hacia un lado */}
        <path
          className="av-hair"
          d="M83 100 Q78 66 100 52 Q118 40 140 46 Q160 52 160 78 Q162 92 156 100 Q152 84 142 80 Q146 90 140 92 Q132 78 118 80 Q122 88 114 90 Q104 80 94 86 Q88 92 83 100 Z"
          fill="url(#av-hair)"
        />
        <path d="M100 60 Q114 52 132 54 M108 68 Q124 60 146 66" fill="none" stroke="#e9e7ff" strokeOpacity=".35" strokeWidth="1.5" strokeLinecap="round" />

        {/* visor con código */}
        <rect x="91" y="93" width="58" height="23" rx="11.5" fill="#07060b" stroke="url(#av-g)" strokeWidth="2.5" />
        <g clipPath="url(#av-visor)">
          <g className="av-code">
            {[0, 1].map((k) => (
              <g key={k} transform={`translate(${k * 60} 0)`}>
                <rect x="96" y="99" width="16" height="2.6" rx="1.3" fill="#a78bfa" />
                <rect x="115" y="99" width="22" height="2.6" rx="1.3" fill="#22d3ee" />
                <rect x="100" y="104" width="26" height="2.6" rx="1.3" fill="#60a5fa" />
                <rect x="129" y="104" width="10" height="2.6" rx="1.3" fill="#a78bfa" />
                <rect x="96" y="109" width="12" height="2.6" rx="1.3" fill="#22d3ee" />
                <rect x="111" y="109" width="30" height="2.6" rx="1.3" fill="#60a5fa" />
              </g>
            ))}
          </g>
          <rect className="av-shine" x="80" y="90" width="10" height="30" fill="#fff" opacity=".35" transform="skewX(-20)" />
        </g>

        {/* sonrisa */}
        <path d="M110 133 Q120 140 130 133" fill="none" stroke="url(#av-g)" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* nodos (fuera del recorte para que no se corten) */}
      {NODOS.map(([x, y, label], i) => (
        <g key={label} className="av-node" style={{ ["--i" as string]: i }}>
          <circle cx={x} cy={y} r="11" fill="#0d0b16" stroke="url(#av-g)" strokeWidth="1.8" />
          <text x={x} y={y + 3} textAnchor="middle" fontFamily="var(--f-mono), monospace" fontSize="7.5" fontWeight="700" fill="#c7d2fe">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
