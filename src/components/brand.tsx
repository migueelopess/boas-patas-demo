import { cn } from "@/lib/utils";

/** Pata desenhada a cheio, o miolo da marca. */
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

/** Marca: pata branca num squircle de gradiente índigo, com halo. */
export function Marca({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-[0.9rem] bg-linear-to-br from-indigo-500 to-indigo-700 text-white shadow-[0_8px_20px_-8px_rgba(61,59,214,0.8)]",
        className
      )}
    >
      <Pata className="size-5" />
    </span>
  );
}

export function Logotipo({
  className,
  tom = "escuro",
}: {
  className?: string;
  /** "claro" para fundos escuros. */
  tom?: "escuro" | "claro";
}) {
  const claro = tom === "claro";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Marca />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.05rem] font-semibold tracking-[-0.03em]",
            claro ? "text-white" : "text-tinta"
          )}
        >
          Boas Patas
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium tracking-[0.12em] whitespace-nowrap uppercase",
            claro ? "text-peri-300" : "text-cinza-400"
          )}
        >
          Clínica Veterinária
        </span>
      </span>
    </span>
  );
}
