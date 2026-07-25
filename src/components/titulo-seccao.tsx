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
    <div
      className={cn(
        "max-w-2xl",
        centrado && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "text-xs font-bold tracking-[0.18em] uppercase",
          claro ? "text-teal-200" : "text-coral-600"
        )}
      >
        {etiqueta}
      </p>
      <h2
        className={cn(
          "mt-3 text-3xl leading-[1.12] font-bold sm:text-4xl md:text-[2.75rem]",
          claro ? "text-cream" : "text-teal-900"
        )}
      >
        {titulo}
      </h2>
      {descricao ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            claro ? "text-teal-100/85" : "text-teal-800/75"
          )}
        >
          {descricao}
        </p>
      ) : null}
    </div>
  );
}
