import Image from "next/image";
import { PhoneIcon } from "lucide-react";

import heroImg from "@/assets/hero.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { Reveal } from "@/components/reveal";
import { clinica } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Pauta de fundo, como o papel de um caderno de receituário. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(to_bottom,var(--color-tinta)_0_1px,transparent_1px_2.25rem)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-14 sm:px-6 md:pt-16 md:pb-20 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-14">
        <Reveal className="flex flex-col items-start">
          <p className="rotulo flex items-center gap-2.5 text-terracota">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-terracota" />
            {clinica.claim} · {clinica.localidade}
          </p>

          <h1 className="mt-6 font-display text-[2.6rem] leading-[0.98] font-medium text-tinta sm:text-[3.4rem] lg:text-[3.6rem]">
            O seu melhor amigo
            <br />
            <em className="font-normal text-garrafa">em boas mãos</em>.
          </h1>

          <div aria-hidden="true" className="mt-7 h-px w-full max-w-md bg-papel-linha" />

          <p className="mt-6 max-w-md text-base leading-relaxed text-tinta-suave md:text-lg">
            Consultas sem pressas, urgências atendidas a qualquer hora e uma
            equipa que conhece o seu animal — e a si — pelo nome.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <BotaoDemo
              acao="marcacao"
              className="w-full bg-garrafa text-papel-claro hover:bg-garrafa-claro sm:w-auto"
            >
              Marcar consulta
            </BotaoDemo>
            <BotaoDemo
              acao="chamada"
              variant="outline"
              className="w-full bg-ocre text-tinta hover:bg-ocre-claro sm:w-auto"
            >
              <PhoneIcon className="size-4" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>
          </div>

          <ul className="mt-8 flex flex-col gap-1.5 text-[0.8rem] text-tinta-suave sm:flex-row sm:gap-6">
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="text-terracota">
                ✦
              </span>
              Resposta no mesmo dia útil
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="text-terracota">
                ✦
              </span>
              Orçamento antes de qualquer tratamento
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120} className="relative">
          {/* Estampa fotográfica: moldura de tinta com filete interior. */}
          <figure className="relative border-2 border-tinta bg-papel-claro p-2 shadow-[8px_8px_0_0_var(--color-garrafa)]">
            <Image
              src={heroImg}
              alt="Uma veterinária a fazer festas na cabeça de um gato malhado, dentro da clínica."
              placeholder="blur"
              preload
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-[17rem] w-full border border-papel-linha object-cover sm:h-[22rem] lg:h-[26rem]"
            />
            <figcaption className="rotulo mt-2.5 flex items-center justify-between gap-3 px-0.5 text-[0.55rem] text-tinta-fraca">
              <span>Consulta n.º 1 · sem pressas</span>
              <span className="text-terracota">Est. {clinica.desde}</span>
            </figcaption>
          </figure>

          {/* Carimbo de urgências, ligeiramente torto de propósito. */}
          <div className="absolute -top-6 -left-4 flex size-[6.5rem] rotate-[-14deg] items-center justify-center rounded-full border-2 border-terracota bg-papel text-terracota sm:-left-8 sm:size-28 lg:-top-8">
            <span className="text-center leading-none">
              <span className="block font-display text-2xl font-semibold sm:text-[1.7rem]">
                24h
              </span>
              <span className="rotulo mt-1 block text-[0.45rem] sm:text-[0.5rem]">
                Urgências
              </span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
