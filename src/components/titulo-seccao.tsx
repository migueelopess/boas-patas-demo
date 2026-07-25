import { cn } from "@/lib/utils";

/**
 * Cabeça de secção ao estilo de catálogo: rótulo em versaletes, filete a
 * separar e o título em didone. Alinhado à esquerda por omissão — a página
 * inteira foge do eixo central.
 */
export function TituloSeccao({
  etiqueta,
  titulo,
  descricao,
  centrado = false,
  tom = "tinta",
  className,
}: {
  etiqueta: string;
  titulo: React.ReactNode;
  descricao?: React.ReactNode;
  centrado?: boolean;
  /** "papel" para secções com fundo escuro. */
  tom?: "tinta" | "papel";
  className?: string;
}) {
  const papel = tom === "papel";

  return (
    <div className={cn("max-w-2xl", centrado && "mx-auto text-center", className)}>
      <div
        className={cn(
          "flex items-center gap-3",
          centrado && "justify-center"
        )}
      >
        <span className={cn("rotulo", papel ? "text-ocre-claro" : "text-terracota")}>
          {etiqueta}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "h-px flex-1",
            papel ? "bg-ocre-claro/35" : "bg-papel-linha",
            centrado && "max-w-16"
          )}
        />
      </div>

      <h2
        className={cn(
          "mt-4 text-[2.1rem] leading-[1.08] font-medium sm:text-[2.6rem] md:text-[3.1rem]",
          papel ? "text-papel-claro" : "text-tinta"
        )}
      >
        {titulo}
      </h2>

      {descricao ? (
        <p
          className={cn(
            "mt-4 text-[0.95rem] leading-relaxed md:text-base",
            papel ? "text-papel/80" : "text-tinta-suave"
          )}
        >
          {descricao}
        </p>
      ) : null}
    </div>
  );
}
