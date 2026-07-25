import Image, { type StaticImageData } from "next/image";

import martaImg from "@/assets/equipa/marta.jpg";
import ritaImg from "@/assets/equipa/rita.jpg";
import tiagoImg from "@/assets/equipa/tiago.jpg";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { equipa, type MembroEquipa } from "@/lib/site";

const retratos: Record<MembroEquipa["slug"], StaticImageData> = {
  marta: martaImg,
  tiago: tiagoImg,
  rita: ritaImg,
};

export function Equipa() {
  return (
    <section
      id="equipa"
      className="grao scroll-mt-28 border-b-2 border-tinta bg-papel-fundo py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Quem o vai receber"
            titulo={
              <>
                Três pessoas,{" "}
                <em className="font-normal text-garrafa">sempre as mesmas</em>
              </>
            }
            descricao="Não há rotatividade nem caras novas a cada visita. É esta a equipa que o seu animal vai conhecer."
          />
        </Reveal>

        <ul className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10">
          {equipa.map((membro, i) => (
            <Reveal as="li" key={membro.slug} delay={i * 100}>
              <article className="text-center">
                {/* Retrato em arco, como um nicho de botica. */}
                <div className="arco mx-auto max-w-[15rem] overflow-hidden border-2 border-tinta bg-papel-claro p-1.5">
                  <Image
                    src={retratos[membro.slug]}
                    alt={membro.alt}
                    placeholder="blur"
                    sizes="15rem"
                    className="arco aspect-[4/5] w-full object-cover"
                  />
                </div>

                <h3 className="mt-5 font-display text-xl font-medium text-tinta">
                  {membro.nome}
                </h3>
                <div
                  aria-hidden="true"
                  className="mx-auto mt-3 h-px w-10 bg-terracota"
                />
                <p className="rotulo mt-3 text-[0.55rem] text-terracota">
                  {membro.cargo}
                </p>
                <p className="mx-auto mt-3 max-w-xs text-[0.875rem] leading-relaxed text-tinta-suave">
                  {membro.bio}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="mx-auto mt-12 max-w-lg border-t border-papel-linha pt-5 text-center text-[0.72rem] leading-relaxed text-tinta-fraca">
          Equipa fictícia, criada para esta demonstração. As fotografias são de
          stock e as pessoas retratadas não têm ligação a estes nomes.
        </p>
      </div>
    </section>
  );
}
