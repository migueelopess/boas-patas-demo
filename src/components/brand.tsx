import { cn } from "@/lib/utils";

/** Pata desenhada a cheio, o miolo do selo. */
export function Pata({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6", className)}
      fill="currentColor"
    >
      <ellipse cx="17.5" cy="26" rx="5.4" ry="7.2" transform="rotate(-18 17.5 26)" />
      <ellipse cx="27.5" cy="19.5" rx="5.6" ry="7.6" transform="rotate(-6 27.5 19.5)" />
      <ellipse cx="38.5" cy="19.5" rx="5.6" ry="7.6" transform="rotate(6 38.5 19.5)" />
      <ellipse cx="48.5" cy="26" rx="5.4" ry="7.2" transform="rotate(18 48.5 26)" />
      <path d="M33 33c7.6 0 13.8 5.2 13.8 11.6 0 4.9-3.7 8.4-8.6 8.4-2.3 0-3.7-.8-5.2-.8s-2.9.8-5.2.8c-4.9 0-8.6-3.5-8.6-8.4C19.2 38.2 25.4 33 33 33z" />
    </svg>
  );
}

/**
 * Selo circular da casa: duplo anel, texto a contornar a circunferência e a
 * pata ao centro. Serve de logótipo e reaparece como carimbo pela página fora.
 */
export function Selo({
  className,
  id = "selo",
}: {
  className?: string;
  id?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className={cn("size-16", className)}
    >
      <defs>
        <path
          id={`${id}-anel`}
          d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          fill="none"
        />
      </defs>

      <circle cx="60" cy="60" r="58" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="1" />

      <text
        fill="currentColor"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="2.4"
        fontFamily="var(--font-archivo), sans-serif"
      >
        <textPath href={`#${id}-anel`} startOffset="50%" textAnchor="middle">
          CLÍNICA VETERINÁRIA · ALVERCA DO RIBATEJO · DESDE 2009 ·
        </textPath>
      </text>

      <g transform="translate(31 30) scale(0.9)" fill="currentColor">
        <ellipse cx="17.5" cy="26" rx="5.4" ry="7.2" transform="rotate(-18 17.5 26)" />
        <ellipse cx="27.5" cy="19.5" rx="5.6" ry="7.6" transform="rotate(-6 27.5 19.5)" />
        <ellipse cx="38.5" cy="19.5" rx="5.6" ry="7.6" transform="rotate(6 38.5 19.5)" />
        <ellipse cx="48.5" cy="26" rx="5.4" ry="7.2" transform="rotate(18 48.5 26)" />
        <path d="M33 33c7.6 0 13.8 5.2 13.8 11.6 0 4.9-3.7 8.4-8.6 8.4-2.3 0-3.7-.8-5.2-.8s-2.9.8-5.2.8c-4.9 0-8.6-3.5-8.6-8.4C19.2 38.2 25.4 33 33 33z" />
      </g>
    </svg>
  );
}

export function Logotipo({
  className,
  tom = "tinta",
}: {
  className?: string;
  /** "papel" para fundos escuros. */
  tom?: "tinta" | "papel";
}) {
  const papel = tom === "papel";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Selo
        id="selo-cabecalho"
        className={cn("size-11 shrink-0", papel ? "text-ocre-claro" : "text-garrafa")}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] leading-none font-semibold tracking-tight",
            papel ? "text-papel-claro" : "text-tinta"
          )}
        >
          Boas Patas
        </span>
        <span
          className={cn(
            "rotulo mt-1.5 text-[0.55rem] whitespace-nowrap",
            papel ? "text-ocre-claro" : "text-terracota"
          )}
        >
          Clínica Veterinária
        </span>
      </span>
    </span>
  );
}
