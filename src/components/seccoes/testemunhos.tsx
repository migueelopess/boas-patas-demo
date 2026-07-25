import { QuoteIcon } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { testemunhos } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Desencontro leve, para a fila de três não ficar rígida. */
const desnivel = ["lg:mt-0", "lg:mt-10", "lg:mt-2"];

export function Testemunhos() {
  return (
    <section
      id="testemunhos"
      className="seccao relative scroll-mt-28 overflow-hidden bg-indigo-950"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_20%_0%,rgba(61,59,214,0.55),transparent_60%),radial-gradient(50%_50%_at_95%_100%,rgba(255,176,32,0.12),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            tom="claro"
            etiqueta="Testemunhos de exemplo"
            titulo="O que diriam os donos"
            descricao={
              <>
                Estes testemunhos são{" "}
                <strong className="font-semibold text-ambar-claro">
                  inventados
                </strong>
                . Servem para mostrar como ficaria esta secção com opiniões
                verdadeiras de clientes.
              </>
            }
          />
        </Reveal>

        <ul className="mt-14 grid gap-5 md:grid-cols-3 lg:items-start lg:gap-6">
          {testemunhos.map((testemunho, i) => (
            <Reveal
              as="li"
              key={testemunho.autor}
              delay={i * 110}
              className={cn(desnivel[i])}
            >
              <figure className="flex h-full flex-col rounded-[1.5rem] bg-white/6 p-6 ring-1 ring-white/12 backdrop-blur-sm md:p-7">
                <div className="flex items-start justify-between gap-3">
                  <QuoteIcon className="size-7 text-peri-400/70" aria-hidden="true" />
                  <span className="shrink-0 rounded-full bg-ambar/15 px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.12em] text-ambar-claro uppercase">
                    Exemplo fictício
                  </span>
                </div>

                <blockquote className="mt-5 flex-1 text-[0.95rem] leading-relaxed text-peri-100/90">
                  <p>{testemunho.texto}</p>
                </blockquote>

                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <span className="block text-[0.9rem] font-semibold text-white">
                    {testemunho.autor}
                  </span>
                  <span className="mt-1 block text-[0.78rem] text-peri-300/70">
                    {testemunho.contexto}
                  </span>
                  <span className="sr-only">
                    (personagem inventada para esta demonstração)
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
