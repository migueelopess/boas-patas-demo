import { ArrowUpRightIcon, InfoIcon } from "lucide-react";

import { AUTOR } from "@/lib/site";

/**
 * Faixa fina, discreta e sempre visível no topo. É a peça mais importante
 * desta página: quem chegar por link direto percebe em dois segundos que a
 * clínica não existe.
 */
export function FaixaDemo() {
  return (
    <div className="sticky top-0 z-50 bg-teal-900 text-teal-50">
      <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 px-4 py-1.5 text-center text-[0.7rem] leading-snug sm:text-xs">
        <InfoIcon
          className="hidden size-3.5 shrink-0 text-teal-300 sm:block"
          aria-hidden="true"
        />
        <span>
          <strong className="font-semibold">Demonstração</strong> — clínica
          fictícia criada por {AUTOR.nome}
        </span>
        <a
          href={AUTOR.url}
          className="inline-flex items-center gap-0.5 font-semibold text-coral-200 underline underline-offset-2 transition-colors hover:text-white"
        >
          Ver o meu site
          <ArrowUpRightIcon className="size-3" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}
