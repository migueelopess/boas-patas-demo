import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { testemunhos } from "@/lib/site";

export function Testemunhos() {
  return (
    <section
      id="testemunhos"
      className="scroll-mt-28 border-b-2 border-tinta py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Testemunhos de exemplo"
            titulo={
              <>
                O que <em className="font-normal text-garrafa">diriam</em> os donos
              </>
            }
            descricao={
              <>
                Estes testemunhos são{" "}
                <strong className="font-semibold text-terracota">inventados</strong>
                . Servem para mostrar como ficaria esta secção com opiniões
                verdadeiras de clientes.
              </>
            }
          />
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3 md:gap-0">
          {testemunhos.map((testemunho, i) => (
            <Reveal
              as="li"
              key={testemunho.autor}
              delay={i * 100}
              className="relative border-2 border-tinta p-6 md:-mr-px md:border-x md:border-y-2 md:p-8 md:first:border-l-2 md:last:border-r-2"
            >
              <figure className="flex h-full flex-col">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-[0.6] font-medium text-papel-linha"
                >
                  &ldquo;
                </span>

                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-tinta">
                  <p>{testemunho.texto}</p>
                </blockquote>

                <figcaption className="mt-6 border-t border-papel-linha pt-4">
                  <span className="titulo-item block text-[0.8rem] text-garrafa">
                    {testemunho.autor}
                  </span>
                  <span className="mt-1.5 block text-[0.75rem] text-tinta-fraca">
                    {testemunho.contexto}
                  </span>
                  <span className="sr-only">
                    (personagem inventada para esta demonstração)
                  </span>
                </figcaption>
              </figure>

              {/* Carimbo de aviso, torto como se tivesse sido batido à mão. */}
              <span className="absolute -top-3 right-4 rotate-[-3deg] border-2 border-terracota bg-papel px-2 py-1 text-[0.5rem] font-bold tracking-[0.18em] text-terracota uppercase">
                Exemplo fictício
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
