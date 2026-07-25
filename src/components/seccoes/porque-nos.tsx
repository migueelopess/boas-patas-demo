import Image from "next/image";

import clinicaImg from "@/assets/clinica.jpg";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { beneficios } from "@/lib/site";

export function PorqueNos() {
  return (
    <section id="porque-nos" className="seccao relative scroll-mt-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_10%_20%,rgba(227,229,255,0.75),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* A coluna do título fica agarrada enquanto os motivos passam ao lado. */}
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <TituloSeccao
            etiqueta="Porquê a Boas Patas"
            titulo="Uma clínica pequena, de propósito"
            descricao="Somos poucos e conhecemos toda a gente. É isso que nos deixa dar o tempo que cada animal merece."
          />

          <div className="relative mt-10 overflow-hidden rounded-[1.75rem] shadow-[0_30px_70px_-35px_rgba(20,20,43,0.55)]">
            <Image
              src={clinicaImg}
              alt="Um cão de pelo ruivo deitado numa cama macia, num espaço claro com plantas."
              placeholder="blur"
              sizes="(min-width: 1024px) 30rem, 100vw"
              className="h-60 w-full object-cover sm:h-72"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-indigo-950/85 via-indigo-950/10 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
              <p className="font-display text-3xl leading-none font-semibold text-white">
                9<span className="text-peri-300">/</span>10
              </p>
              <p className="max-w-[13rem] text-right text-[0.8rem] leading-snug text-peri-200/90">
                donos voltam a marcar connosco no ano seguinte
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="flex flex-col gap-3">
          {beneficios.map((beneficio, i) => (
            <Reveal as="li" key={beneficio.titulo} delay={i * 80}>
              <div className="group flex gap-5 rounded-[1.4rem] bg-white p-6 ring-1 ring-linha transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-32px_rgba(20,20,43,0.45)] hover:ring-peri-200 md:p-7">
                <span
                  aria-hidden="true"
                  className="font-display text-lg leading-none font-semibold text-peri-300 transition-colors duration-500 group-hover:text-indigo-500"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-tinta">
                    {beneficio.titulo}
                  </h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-cinza-600">
                    {beneficio.descricao}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
