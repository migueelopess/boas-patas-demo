import Image from "next/image";
import { ClockIcon, HeartHandshakeIcon, HouseIcon, PhoneCallIcon } from "lucide-react";

import clinicaImg from "@/assets/clinica.jpg";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { beneficios } from "@/lib/site";

const icones = {
  casa: HouseIcon,
  coracao: HeartHandshakeIcon,
  relogio: ClockIcon,
  telefone: PhoneCallIcon,
} as const;

export function PorqueNos() {
  return (
    <section id="porque-nos" className="scroll-mt-32 bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal className="relative order-last lg:order-first">
          <div className="overflow-hidden rounded-[2rem] shadow-xl shadow-teal-900/10 md:rounded-[2.5rem]">
            <Image
              src={clinicaImg}
              alt="Um cão de pelo ruivo deitado numa cama macia, num espaço claro com plantas."
              placeholder="blur"
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-72 w-full object-cover sm:h-96 lg:h-[30rem]"
            />
          </div>

          <div className="absolute right-4 -bottom-6 max-w-[15rem] rounded-2xl bg-teal-600 px-5 py-4 text-white shadow-xl shadow-teal-900/20 sm:right-6">
            <p className="font-heading text-3xl font-bold">9 em 10</p>
            <p className="mt-1 text-sm leading-snug text-teal-50/90">
              donos voltam a marcar connosco no ano seguinte
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <TituloSeccao
              etiqueta="Porquê a Boas Patas"
              titulo="Uma clínica pequena, de propósito"
              descricao="Somos poucos e conhecemos toda a gente. É isso que nos deixa dar o tempo que cada animal merece."
            />
          </Reveal>

          <ul className="mt-9 grid gap-6 sm:grid-cols-2">
            {beneficios.map((beneficio, i) => {
              const Icone = icones[beneficio.icone];

              return (
                <Reveal as="li" key={beneficio.titulo} delay={i * 80}>
                  <span className="grid size-11 place-items-center rounded-2xl bg-coral-50 text-coral-600">
                    <Icone className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-teal-900">
                    {beneficio.titulo}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-teal-800/75">
                    {beneficio.descricao}
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
