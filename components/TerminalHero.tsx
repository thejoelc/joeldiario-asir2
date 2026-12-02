"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export interface TerminalSemanaItem {
  slug: string;
  numero: number;
  titulo: string;
  rangoTexto: string;
}

interface Props {
  publicadas: TerminalSemanaItem[];
  total: number;
}

type LogEntry = {
  id: number;
  cmd?: string;
  lines: { kind?: "ok" | "run" | "muted" | "warn"; text: string; href?: string }[];
};

const pad = (n: number) => String(n).padStart(2, "0");

const QUICK_CMDS = ["help", "reto", "asignaturas", "recientes", "clear"] as const;

export default function TerminalHero({ publicadas, total }: Props) {
  const router = useRouter();
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);

  const ultima = publicadas.at(-1);
  const recientes = publicadas.slice(-3).reverse();

  const initialLogs: LogEntry[] = [
    {
      id: 1,
      cmd: "whoami",
      lines: [{ text: "Joel Alexander Caranqui Cancino · 2º ASIR" }],
    },
    {
      id: 2,
      cmd: "tail -1 diario.log",
      lines: ultima
        ? [
            { kind: "ok", text: `[sem ${pad(ultima.numero)}] ${ultima.titulo}`, href: `/semanas/${ultima.slug}` },
            { kind: "run", text: `[▸] ${ultima.rangoTexto}` },
          ]
        : [{ kind: "muted", text: "(aún vacío)" }],
    },
    {
      id: 3,
      cmd: "ls diario/ | wc -l",
      lines: [{ text: `${publicadas.length}/${total} semanas documentadas` }],
    },
  ];

  const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
  const nextId = useRef(4);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs]);

  const runCommand = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();
    const [cmd, arg] = lower.split(/\s+/);

    setHistory((h) => [clean, ...h.slice(0, 19)]);
    setHistIdx(-1);

    if (cmd === "clear" || cmd === "cls") {
      setLogs([]);
      return;
    }

    let lines: LogEntry["lines"] = [];

    if (cmd === "help" || cmd === "?") {
      lines = [
        { kind: "run", text: "Comandos disponibles:" },
        { text: "  reto         estado del reto ETHAZI" },
        { text: "  asignaturas  módulos de 2º ASIR" },
        { text: "  recientes    últimas entradas publicadas" },
        { text: "  open <num>   abrir semana (ej: open 07)" },
        { text: "  clear        limpiar terminal" },
      ];
    } else if (cmd === "whoami") {
      lines = [{ text: "Joel Caranqui · 22 años · DAW -> 2º ASIR" }];
    } else if (cmd === "status" || cmd === "uname") {
      lines = [
        { kind: "ok", text: `curso=2026-2027  progreso=${publicadas.length}/${total} semanas` },
        { kind: "muted", text: "stack: VLANs · DMZ · OpenVPN · Nginx · Linux" },
      ];
    } else if (cmd === "reto" || cmd === "ethazi") {
      lines = [
        { kind: "ok", text: "[Reto 3] Empresa IT desde cero — PRESENTADO" },
        { text: "Red segmentada (VLAN/DMZ/VPN) + Web IAW en hosting" },
      ];
    } else if (cmd === "asignaturas" || cmd === "modulos") {
      lines = [
        { kind: "ok", text: "[OK] SRI (Redes) · IAW (Web) · ASO (Sistemas)" },
        { kind: "warn", text: "[!] A reforzar: GBD · SAD · FH" },
      ];
    } else if (cmd === "recientes" || cmd === "ls") {
      lines = recientes.map((s) => ({
        kind: "ok",
        text: `sem-${pad(s.numero)}  ${s.titulo} -> abrir`,
        href: `/semanas/${s.slug}`,
      }));
    } else if (cmd === "open" || cmd === "cat") {
      const n = Number.parseInt(arg ?? "", 10);
      const match = publicadas.find((s) => s.numero === n);
      if (match) {
        lines = [{ kind: "ok", text: `Abriendo /semanas/${match.slug}...`, href: `/semanas/${match.slug}` }];
        setLogs((prev) => [...prev, { id: nextId.current++, cmd: clean, lines }]);
        router.push(`/semanas/${match.slug}`);
        return;
      } else if (Number.isFinite(n) && n >= 1 && n <= total) {
        lines = [{ kind: "warn", text: `semana-${pad(n)} aún está pendiente de escribir.` }];
      } else {
        lines = [{ kind: "warn", text: "Uso: open <número> (ej: open 07)" }];
      }
    } else {
      lines = [{ kind: "warn", text: `bash: ${cmd}: comando no encontrado (prueba 'help')` }];
    }

    setLogs((prev) => [...prev, { id: nextId.current++, cmd: clean, lines }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput("");
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div
      className="terminal glass spot"
      data-in
      style={{ ["--d" as string]: ".35s" }}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="term-bar">
        <i />
        <i />
        <i />
        <span>joel@asir2: ~ (interactiva)</span>
      </div>

      <div className="term-body" ref={bodyRef}>
        {logs.map((entry) => (
          <div key={entry.id} className="term-entry">
            {entry.cmd && (
              <p className="t-cmd">
                <b>$</b> <span>{entry.cmd}</span>
              </p>
            )}
            {entry.lines.map((line, idx) => (
              <p key={idx} className="t-out">
                {line.href ? (
                  <Link href={line.href} className="t-link" onClick={(e) => e.stopPropagation()}>
                    <em className={line.kind ?? ""}>{line.text}</em>
                  </Link>
                ) : (
                  <em className={line.kind ?? ""}>{line.text}</em>
                )}
              </p>
            ))}
          </div>
        ))}

        <form onSubmit={onSubmit} className="term-form">
          <label htmlFor="hero-term-input" className="sr-only">
            Comando de terminal
          </label>
          <b>$</b>
          <input
            ref={inputRef}
            id="hero-term-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="escribe 'help'..."
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>

      <div className="term-hints" onClick={(e) => e.stopPropagation()}>
        {QUICK_CMDS.map((c) => (
          <button key={c} type="button" onClick={() => runCommand(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
