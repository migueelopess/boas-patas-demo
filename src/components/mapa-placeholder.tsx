import { clinica } from "@/lib/site";

/**
 * Mapa ilustrativo. Não é um mapa a sério de propósito: a morada é inventada
 * e não faria sentido apontar para um sítio real.
 */
export function MapaPlaceholder() {
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
      <svg
        viewBox="0 0 400 200"
        className="h-40 w-full sm:h-44"
        role="img"
        aria-label={`Mapa ilustrativo da localização fictícia: ${clinica.morada}`}
      >
        <defs>
          <linearGradient id="mapa-fundo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#272269" />
          </linearGradient>
          <radialGradient id="mapa-brilho" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#8b8dfb" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8b8dfb" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="200" fill="url(#mapa-fundo)" />
        <circle cx="200" cy="92" r="90" fill="url(#mapa-brilho)" />

        <g stroke="#c7c9ff" strokeOpacity="0.12" strokeWidth="1">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 32} y1="0" x2={i * 32} y2="200" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 32} x2="400" y2={i * 32} />
          ))}
        </g>

        <g fill="#c7c9ff" fillOpacity="0.08">
          <rect x="34" y="26" width="72" height="42" rx="8" />
          <rect x="224" y="122" width="60" height="54" rx="8" />
          <rect x="326" y="112" width="54" height="40" rx="8" />
          <rect x="44" y="152" width="80" height="34" rx="8" />
        </g>

        <g stroke="#a5a8ff" strokeOpacity="0.55" strokeLinecap="round" fill="none">
          <path d="M-10 140 C 90 140, 130 88, 220 88 S 340 56, 420 62" strokeWidth="7" />
          <path d="M150 -10 C 154 64, 186 112, 190 220" strokeWidth="4" />
        </g>

        <circle cx="200" cy="91" r="20" fill="#ffb020" fillOpacity="0.16" />
        <circle cx="200" cy="91" r="7" fill="#ffb020" />
        <circle cx="200" cy="91" r="2.5" fill="#1e1b4b" />
      </svg>

      <p className="bg-white/5 px-4 py-2.5 text-[0.7rem] leading-snug text-peri-300/70">
        Mapa ilustrativo — a morada é fictícia, tal como a clínica.
      </p>
    </div>
  );
}
