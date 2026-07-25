import Image, { type StaticImageData } from "next/image";

import martaImg from "@/assets/equipa/marta.jpg";
import ritaImg from "@/assets/equipa/rita.jpg";
import tiagoImg from "@/assets/equipa/tiago.jpg";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { equipa, type MembroEquipa } from "@/lib/site";
import { cn } from "@/lib/utils";

const retratos: Record<MembroEquipa["slug"], StaticImageData> = {
  marta: martaImg,
  tiago: tiagoImg,
  rita: ritaImg,
};

/** Desencontro vertical: quebra a linha da grelha sem desarrumar. */
const desnivel: Record<MembroEquipa["slug"], string> = {
  marta: "lg:mt-0",
  tiago: "lg:mt-14",
  rita: "lg:mt-6",
};

export function Equipa() {
  return (
    <section id="equipa" className="seccao relative scroll-mt-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_10%,rgba(227,229,255,0.8),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Quem o vai receber"
            titulo="Três pessoas, sempre as mesmas"
            descricao="Não há rotatividade nem caras novas a cada visita. É esta a equipa que o seu animal vai conhecer."
          />
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-start lg:gap-7">
          {equipa.map((membro, i) => (
            <Reveal
              as="li"
              key={membro.slug}
              delay={i * 110}
              className={cn(desnivel[membro.slug])}
            >
              <article className="group">
                <div className="relative overflow-hidden rounded-[1.5rem] shadow-[0_26px_60px_-34px_rgba(20,20,43,0.6)]">
                  <Image
                    src={retratos[membro.slug]}
                    alt={membro.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 100vw"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-indigo-950/70 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/15 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-white uppercase backdrop-blur-md">
                    {membro.cargo}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-tinta">
                  {membro.nome}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-cinza-600">
                  {membro.bio}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="mx-auto mt-16 max-w-xl rounded-2xl bg-peri-50 px-5 py-4 text-center text-[0.78rem] leading-relaxed text-cinza-600 ring-1 ring-peri-100">
          Equipa fictícia, criada para esta demonstração. As fotografias são de
          stock e as pessoas retratadas não têm ligação a estes nomes.
        </p>
      </div>
    </section>
  );
}
