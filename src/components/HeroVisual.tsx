import { useEffect, useState } from "react";

/**
 * Schemat poglądowy architektury: to, czym Codeast faktycznie się zajmuje.
 * Pakiety danych wędrują ścieżką żądania: klient → edge → gateway → core → LLM → wektory,
 * oraz gałęzią asynchroniczną: gateway → event bus → workers → core → baza.
 */

type Node = { id: string; x: number; y: number; t: string; s: string; hot?: boolean; dash?: boolean };

const W = 140;
const H = 50;

const NODES: Node[] = [
  { id: "client", x: 95, y: 55, t: "Web · Mobile", s: "React · RN" },
  { id: "edge", x: 280, y: 55, t: "Edge", s: "WAF · CDN" },
  { id: "obs", x: 465, y: 55, t: "Observability", s: "OpenTelemetry" },
  { id: "auth", x: 95, y: 165, t: "Auth", s: "OIDC · SSO" },
  { id: "gw", x: 280, y: 165, t: "API Gateway", s: "OpenAPI" },
  { id: "bus", x: 465, y: 165, t: "Event bus", s: "asynchronicznie" },
  { id: "db", x: 95, y: 280, t: "PostgreSQL", s: "replikacja" },
  { id: "core", x: 280, y: 280, t: "Core services", s: "ASP.NET Core" },
  { id: "wrk", x: 465, y: 280, t: "Workers", s: "kolejki zadań" },
  { id: "vec", x: 95, y: 395, t: "pgvector", s: "RAG" },
  { id: "llm", x: 280, y: 395, t: "LLM on-premise", s: "vLLM", hot: true },
  { id: "ci", x: 465, y: 395, t: "CI/CD", s: "IaC · canary", dash: true },
];

const EDGES = [
  { d: "M165 55 H210" },
  { d: "M280 80 V140" },
  { d: "M210 165 H165" },
  { d: "M350 165 H395" },
  { d: "M280 190 V255" },
  { d: "M210 280 H165" },
  { d: "M465 190 V255" },
  { d: "M350 280 H395" },
  { d: "M350 55 H395" },
  { d: "M280 305 V370", hot: true },
  { d: "M210 395 H165", hot: true },
  { d: "M395 395 H350", dash: true },
];

const CHAIN_A = ["M165 55 H210", "M280 80 V140", "M280 190 V255", "M280 305 V370", "M210 395 H165"];
const CHAIN_B = ["M350 165 H395", "M465 190 V255", "M395 280 H350", "M210 280 H165"];
const CYCLE = 7;

function Packet({ d, i, n, offset, hot }: { d: string; i: number; n: number; offset: number; hot?: boolean }) {
  const a = i / n;
  const b = (i + 0.9) / n;
  const common = { dur: `${CYCLE}s`, begin: `${offset}s`, repeatCount: "indefinite" } as const;
  return (
    <circle r="3.5" fill={hot ? "#EC4899" : "#8B5CF6"} filter="url(#glow)" opacity="0">
      <animateMotion {...common} path={d} keyPoints="0;0;1;1" keyTimes={`0;${a};${b};1`} calcMode="linear" />
      <animate
        {...common}
        attributeName="opacity"
        values="0;0;1;1;0;0"
        keyTimes={`0;${a};${Math.min(a + 0.02, b)};${Math.max(b - 0.02, a)};${b};1`}
      />
    </circle>
  );
}

export default function HeroVisual() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <figure className="glass rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(139,92,246,0.12)]">
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 font-mono text-xs text-gray-400">
        <span>system / przegląd architektury</span>
        <span className="text-gray-500">schemat poglądowy</span>
      </div>

      <svg viewBox="0 0 560 450" role="img" aria-label="Przykładowa architektura systemu: klient, edge, gateway, usługi, baza danych, kolejki i lokalny model LLM" className="w-full h-auto p-3">
        <defs>
          <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {EDGES.map((e, i) => (
          <path
            key={i}
            d={e.d}
            fill="none"
            strokeWidth="1.5"
            stroke={e.hot ? "rgba(236,72,153,0.55)" : "rgba(255,255,255,0.2)"}
            strokeDasharray={e.dash ? "4 5" : undefined}
          />
        ))}

        {NODES.map((n) => (
          <g key={n.id} transform={`translate(${n.x - W / 2} ${n.y - H / 2})`}>
            <rect
              width={W}
              height={H}
              rx="12"
              fill={n.hot ? "rgba(236,72,153,0.10)" : "rgba(255,255,255,0.05)"}
              stroke={n.hot ? "rgba(236,72,153,0.7)" : "rgba(255,255,255,0.16)"}
              strokeDasharray={n.dash ? "4 5" : undefined}
            />
            <text x={W / 2} y="22" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="13" fill="#f4f4f8">
              {n.t}
            </text>
            <text x={W / 2} y="39" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="10.5" fill="#9ca3af">
              {n.s}
            </text>
          </g>
        ))}

        {!reduced && (
          <>
            {CHAIN_A.map((d, i) => (
              <Packet key={`a${i}`} d={d} i={i} n={CHAIN_A.length} offset={0} hot={i >= 3} />
            ))}
            {CHAIN_B.map((d, i) => (
              <Packet key={`b${i}`} d={d} i={i} n={CHAIN_B.length} offset={-CYCLE / 2} />
            ))}
          </>
        )}
      </svg>
    </figure>
  );
}