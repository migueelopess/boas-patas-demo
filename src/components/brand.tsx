import { cn } from "@/lib/utils";

/** Marca gráfica da clínica: uma pata simples, desenhada à mão em SVG. */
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

export function Logotipo({
  className,
  tom = "escuro",
}: {
  className?: string;
  /** "escuro" para fundos claros, "claro" para fundos escuros. */
  tom?: "escuro" | "claro";
}) {
  const claro = tom === "claro";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl shadow-sm",
          claro ? "bg-cream text-teal-700" : "bg-teal-600 text-white"
        )}
      >
        <Pata className="size-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[1.15rem] font-bold tracking-tight",
            claro ? "text-cream" : "text-teal-900"
          )}
        >
          Boas Patas
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.6rem] font-semibold tracking-[0.16em] uppercase",
            claro ? "text-teal-200" : "text-teal-600"
          )}
        >
          Clínica Veterinária
        </span>
      </span>
    </span>
  );
}
