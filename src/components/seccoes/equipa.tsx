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
    <section id="equipa" className="scroll-mt-32 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Quem o vai receber"
            titulo="Três pessoas, sempre as mesmas"
            descricao="Não há rotatividade nem caras novas a cada visita. É esta a equipa que o seu animal vai conhecer."
          />
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {equipa.map((membro, i) => (
            <Reveal as="li" key={membro.slug} delay={i * 100}>
              <article className="group h-full overflow-hidden rounded-3xl border border-teal-100 bg-cream transition-shadow hover:shadow-lg hover:shadow-teal-900/5">
                <div className="overflow-hidden">
                  <Image
                    src={retratos[membro.slug]}
                    alt={membro.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 100vw"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-teal-900">
                    {membro.nome}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-coral-600">
                    {membro.cargo}
                  </p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-teal-800/75">
                    {membro.bio}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-center text-xs text-teal-800/55">
          Equipa fictícia, criada para esta demonstração. As fotografias são de
          stock e as pessoas retratadas não têm ligação a estes nomes.
        </p>
      </div>
    </section>
  );
}
