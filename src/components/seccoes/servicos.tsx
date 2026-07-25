import {
  BathIcon,
  NfcIcon,
  ScissorsIcon,
  SirenIcon,
  StethoscopeIcon,
  SyringeIcon,
} from "lucide-react";

import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { servicos, type Servico } from "@/lib/site";

const icones: Record<Servico["icone"], React.ElementType> = {
  estetoscopio: StethoscopeIcon,
  seringa: SyringeIcon,
  bisturi: ScissorsIcon,
  urgencia: SirenIcon,
  banho: BathIcon,
  chip: NfcIcon,
};

export function Servicos() {
  return (
    <section id="servicos" className="scroll-mt-28 border-b-2 border-tinta py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="grid gap-6 md:grid-cols-[1fr_1.05fr] md:items-end md:gap-12">
          <TituloSeccao
            etiqueta="O que fazemos"
            titulo={
              <>
                Tudo o que o seu animal precisa,{" "}
                <em className="font-normal text-garrafa">na mesma porta</em>
              </>
            }
          />
          <p className="text-[0.95rem] leading-relaxed text-tinta-suave md:pb-2 md:text-base">
            Da vacina anual à urgência de domingo à noite. Sem andar de clínica
            em clínica, sem repetir a história toda de cada vez.
          </p>
        </Reveal>

        {/* Lista de catálogo: numeração, filetes e nada de caixas. */}
        <ol className="mt-12 grid border-t border-papel-linha md:grid-cols-2 md:gap-x-12">
          {servicos.map((servico, i) => {
            const Icone = icones[servico.icone];
            const destaque = servico.icone === "urgencia";

            return (
              <Reveal as="li" key={servico.id} delay={(i % 2) * 90}>
                <article className="group flex gap-4 border-b border-papel-linha py-6 transition-colors hover:bg-papel-fundo/50 sm:gap-6 sm:py-7">
                  <span
                    aria-hidden="true"
                    className="font-display text-lg leading-none font-medium text-tinta-fraca transition-colors group-hover:text-terracota"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="flex-1">
                    <h3
                      className={
                        destaque
                          ? "titulo-item flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.95rem] text-terracota"
                          : "titulo-item flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.95rem] text-tinta"
                      }
                    >
                      {servico.titulo}
                      {destaque ? (
                        <span className="rotulo border border-terracota px-1.5 py-px text-[0.5rem] text-terracota">
                          24 horas
                        </span>
                      ) : null}
                    </h3>
                    <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-tinta-suave">
                      {servico.descricao}
                    </p>
                  </div>

                  <Icone
                    className={
                      destaque
                        ? "mt-0.5 size-6 shrink-0 text-terracota"
                        : "mt-0.5 size-6 shrink-0 text-garrafa/50 transition-colors group-hover:text-garrafa"
                    }
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
