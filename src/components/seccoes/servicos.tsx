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
    <section id="servicos" className="scroll-mt-32 bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="O que fazemos"
            titulo="Tudo o que o seu animal precisa, na mesma porta"
            descricao="Da vacina anual à urgência de domingo à noite. Sem andar de clínica em clínica, sem repetir a história toda de cada vez."
          />
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {servicos.map((servico, i) => {
            const Icone = icones[servico.icone];
            const destaque = servico.icone === "urgencia";

            return (
              <Reveal as="li" key={servico.id} delay={(i % 3) * 90}>
                <article
                  className={
                    destaque
                      ? "group h-full rounded-3xl border border-coral-200 bg-coral-50 p-6 transition-shadow hover:shadow-lg hover:shadow-coral-900/5 md:p-7"
                      : "group h-full rounded-3xl border border-teal-100 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-teal-900/5 md:p-7"
                  }
                >
                  <span
                    className={
                      destaque
                        ? "grid size-12 place-items-center rounded-2xl bg-coral-500 text-white transition-transform group-hover:scale-105"
                        : "grid size-12 place-items-center rounded-2xl bg-teal-50 text-teal-600 transition-transform group-hover:scale-105"
                    }
                  >
                    <Icone className="size-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-xl font-bold text-teal-900">
                    {servico.titulo}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-teal-800/75">
                    {servico.descricao}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
