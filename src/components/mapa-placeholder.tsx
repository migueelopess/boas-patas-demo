import { MapPinIcon } from "lucide-react";

import { clinica } from "@/lib/site";

/**
 * Mapa ilustrativo. Não é um mapa a sério de propósito: a morada é inventada
 * e não faria sentido apontar para um sítio real.
 */
export function MapaPlaceholder() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-teal-800/60">
      <svg
        viewBox="0 0 400 220"
        className="h-44 w-full sm:h-52"
        role="img"
        aria-label={`Mapa ilustrativo da localização fictícia: ${clinica.morada}`}
      >
        <rect width="400" height="220" fill="#0b423c" />
        <g stroke="#12645b" strokeWidth="1">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="220" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 44} x2="400" y2={i * 44} />
          ))}
        </g>
        <g stroke="#17786c" strokeLinecap="round" fill="none">
          <path d="M-10 150 C 90 150, 130 96, 220 96 S 340 60, 420 66" strokeWidth="13" />
          <path d="M150 -10 C 154 70, 186 120, 190 240" strokeWidth="9" />
          <path d="M300 -10 L 300 240" strokeWidth="6" />
        </g>
        <g fill="#0f6e63" opacity="0.55">
          <rect x="30" y="30" width="70" height="42" rx="6" />
          <rect x="222" y="128" width="58" height="56" rx="6" />
          <rect x="330" y="120" width="52" height="40" rx="6" />
          <rect x="42" y="168" width="80" height="34" rx="6" />
        </g>
        <circle cx="200" cy="99" r="26" fill="#e2603b" opacity="0.22" />
        <circle cx="200" cy="99" r="8" fill="#e2603b" />
        <circle cx="200" cy="99" r="3" fill="#fdfaf5" />
      </svg>

      <p className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 bg-teal-950/70 px-4 py-2.5 text-[0.7rem] leading-snug text-teal-100/80 backdrop-blur-sm">
        <MapPinIcon className="size-3.5 shrink-0 text-coral-300" aria-hidden="true" />
        Mapa ilustrativo — a morada é fictícia, tal como a clínica.
      </p>
    </div>
  );
}
