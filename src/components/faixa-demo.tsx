import { ArrowUpRightIcon } from "lucide-react";

import { AUTOR } from "@/lib/site";

/**
 * Faixa fina, discreta e sempre visível no topo. É a peça mais importante
 * desta página: quem chegar por link direto percebe em dois segundos que a
 * clínica não existe.
 */
export function FaixaDemo() {
  return (
    <div className="bg-indigo-950 text-peri-200">
      <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 px-4 py-2 text-center text-[0.7rem] leading-snug sm:text-[0.75rem]">
        <span className="hidden shrink-0 rounded-full bg-ambar/15 px-2 py-0.5 text-[0.55rem] font-semibold tracking-[0.14em] text-ambar-claro uppercase sm:inline-block">
          Demo
        </span>
        <span>
          <strong className="font-semibold text-white">Demonstração</strong> —
          clínica fictícia criada por {AUTOR.nome}
        </span>
        <a
          href={AUTOR.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 font-semibold text-ambar-claro underline decoration-ambar-claro/40 underline-offset-2 transition-colors hover:text-white hover:decoration-white"
        >
          Ver o meu site
          <ArrowUpRightIcon className="size-3" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
