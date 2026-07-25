import Image from "next/image";

import clinicaImg from "@/assets/clinica.jpg";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { beneficios } from "@/lib/site";

export function PorqueNos() {
  return (
    <section
      id="porque-nos"
      className="grao scroll-mt-28 border-b-2 border-tinta bg-papel-fundo py-14 md:py-20"
    >
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="relative">
          <figure className="border-2 border-tinta bg-papel-claro p-2">
            <Image
              src={clinicaImg}
              alt="Um cão de pelo ruivo deitado numa cama macia, num espaço claro com plantas."
              placeholder="blur"
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="h-64 w-full border border-papel-linha object-cover sm:h-80 lg:h-[26rem]"
            />
            <figcaption className="rotulo mt-2.5 px-0.5 text-[0.55rem] text-tinta-fraca">
              Sala de recobro · manhã de terça
            </figcaption>
          </figure>

          {/* Números redondos, em caixa de tinta cheia. */}
          <div className="mt-4 flex items-center gap-4 border-2 border-tinta bg-garrafa px-5 py-4 text-papel-claro">
            <span className="font-display text-3xl leading-none font-medium text-ocre-claro">
              9/10
            </span>
            <span className="text-[0.8rem] leading-snug text-papel/85">
              donos voltam a marcar connosco no ano seguinte
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <TituloSeccao
              etiqueta="Porquê a Boas Patas"
              titulo={
                <>
                  Uma clínica pequena,{" "}
                  <em className="font-normal text-terracota">de propósito</em>
                </>
              }
              descricao="Somos poucos e conhecemos toda a gente. É isso que nos deixa dar o tempo que cada animal merece."
            />
          </Reveal>

          <dl className="mt-9 border-t border-papel-linha">
            {beneficios.map((beneficio, i) => (
              <Reveal
                as="div"
                key={beneficio.titulo}
                delay={i * 80}
                className="grid gap-1.5 border-b border-papel-linha py-5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:py-6"
              >
                <dt className="titulo-item text-[0.85rem] text-garrafa">
                  {beneficio.titulo}
                </dt>
                <dd className="text-[0.9rem] leading-relaxed text-tinta-suave">
                  {beneficio.descricao}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
