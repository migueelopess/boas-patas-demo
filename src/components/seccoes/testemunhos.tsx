import { QuoteIcon, StarIcon } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { testemunhos } from "@/lib/site";

export function Testemunhos() {
  return (
    <section id="testemunhos" className="scroll-mt-32 bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Testemunhos de exemplo"
            titulo="O que diriam os donos"
            descricao={
              <>
                Estes testemunhos são{" "}
                <strong className="font-semibold text-coral-700">
                  inventados
                </strong>
                . Servem para mostrar como ficaria esta secção com opiniões
                verdadeiras de clientes.
              </>
            }
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {testemunhos.map((testemunho, i) => (
            <Reveal as="li" key={testemunho.autor} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-3xl border border-teal-100 bg-white p-6 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <QuoteIcon
                    className="size-7 text-teal-200"
                    aria-hidden="true"
                  />
                  <span className="rounded-full bg-coral-50 px-2.5 py-1 text-[0.65rem] font-bold tracking-wider text-coral-700 uppercase">
                    Exemplo fictício
                  </span>
                </div>

                <div
                  className="mt-4 flex gap-0.5"
                  role="img"
                  aria-label="Avaliação de exemplo: 5 em 5 estrelas"
                >
                  {Array.from({ length: 5 }).map((_, estrela) => (
                    <StarIcon
                      key={estrela}
                      className="size-4 fill-[#e6a028] text-[#e6a028]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-teal-800/85">
                  <p>“{testemunho.texto}”</p>
                </blockquote>

                <figcaption className="mt-5 border-t border-teal-100 pt-4">
                  <span className="block text-sm font-bold text-teal-900">
                    {testemunho.autor}
                  </span>
                  <span className="mt-0.5 block text-xs text-teal-800/60">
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
