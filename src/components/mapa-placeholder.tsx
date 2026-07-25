import { clinica } from "@/lib/site";

/**
 * Mapa ilustrativo, desenhado como uma gravura antiga. Não é um mapa a sério
 * de propósito: a morada é inventada e não faria sentido apontar para um sítio
 * real.
 */
export function MapaPlaceholder() {
  return (
    <div className="border-2 border-ocre-claro/30 bg-garrafa-escuro p-1.5">
      <svg
        viewBox="0 0 400 220"
        className="h-40 w-full sm:h-48"
        role="img"
        aria-label={`Mapa ilustrativo da localização fictícia: ${clinica.morada}`}
      >
        <rect width="400" height="220" fill="#142a20" />

        <g stroke="#2c5a42" strokeWidth="0.75" opacity="0.9">
          {Array.from({ length: 21 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="220" />
          ))}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />
          ))}
        </g>

        <g fill="#1f4232" stroke="#2c5a42" strokeWidth="1">
          <rect x="30" y="30" width="72" height="44" />
          <rect x="222" y="128" width="60" height="58" />
          <rect x="330" y="118" width="54" height="42" />
          <rect x="42" y="166" width="82" height="36" />
        </g>

        <g stroke="#c08a22" strokeLinecap="square" fill="none" opacity="0.85">
          <path d="M-10 150 C 90 150, 130 96, 220 96 S 340 60, 420 66" strokeWidth="6" />
          <path d="M150 -10 C 154 70, 186 120, 190 240" strokeWidth="4" />
          <path d="M300 -10 L 300 240" strokeWidth="2.5" />
        </g>

        {/* Cruz de localização, em terracota. */}
        <g stroke="#c9694a" strokeWidth="2">
          <line x1="180" y1="99" x2="220" y2="99" />
          <line x1="200" y1="79" x2="200" y2="119" />
        </g>
        <circle cx="200" cy="99" r="11" fill="none" stroke="#c9694a" strokeWidth="2" />
        <circle cx="200" cy="99" r="3.5" fill="#c9694a" />
      </svg>

      <p className="rotulo mt-2 px-0.5 text-[0.5rem] leading-relaxed text-ocre-claro/70">
        Mapa ilustrativo — morada fictícia
      </p>
    </div>
  );
}
