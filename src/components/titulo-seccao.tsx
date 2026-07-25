import { cn } from "@/lib/utils";

export function TituloSeccao({
  etiqueta,
  titulo,
  descricao,
  centrado = false,
  tom = "escuro",
  className,
}: {
  etiqueta: string;
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  centrado?: boolean;
  /** "claro" para secções com fundo escuro. */
  tom?: "escuro" | "claro";
  className?: string;
}) {
  const claro = tom === "claro";

  return (
    <div className={cn("max-w-2xl", centrado && "mx-auto text-center", className)}>
      <span
        className={cn(
          "rotulo inline-flex items-center gap-2 rounded-full px-3 py-1.5",
          claro
            ? "bg-white/10 text-peri-200 ring-1 ring-white/15"
            : "bg-peri-50 text-indigo-700 ring-1 ring-peri-100"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full",
            claro ? "bg-ambar" : "bg-indigo-500"
          )}
        />
        {etiqueta}
      </span>

      <h2
        className={cn(
          "mt-5 text-[2.1rem] leading-[1.06] font-semibold sm:text-[2.6rem] md:text-[3.1rem]",
          claro ? "text-white" : "text-tinta"
        )}
      >
        {titulo}
      </h2>

      {descricao ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed md:text-lg",
            claro ? "text-peri-200/80" : "text-cinza-600"
          )}
        >
          {descricao}
        </p>
      ) : null}
    </div>
  );
}
