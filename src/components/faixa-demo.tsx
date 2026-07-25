import { ArrowUpRightIcon } from "lucide-react";

import { AUTOR } from "@/lib/site";

/**
 * Faixa fina, discreta e sempre visível no topo. É a peça mais importante
 * desta página: quem chegar por link direto percebe em dois segundos que a
 * clínica não existe.
 */
export function FaixaDemo() {
  return (
    <div className="grao border-b border-tinta bg-tinta text-papel">
      <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-4 py-1.5 text-center text-[0.68rem] leading-snug sm:text-[0.72rem]">
        <span className="hidden shrink-0 border border-ocre-claro/60 px-1.5 py-px text-[0.55rem] font-bold tracking-[0.18em] text-ocre-claro uppercase sm:inline-block">
          Demo
        </span>
        <span>
          <strong className="font-semibold">Demonstração</strong> — clínica
          fictícia criada por {AUTOR.nome}
        </span>
        <a
          href={AUTOR.url}
          className="inline-flex items-center gap-0.5 font-semibold text-ocre-claro underline decoration-ocre-claro/50 underline-offset-2 transition-colors hover:text-papel-claro hover:decoration-papel-claro"
        >
          Ver o meu site
          <ArrowUpRightIcon className="size-3" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
