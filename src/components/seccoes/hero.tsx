import Image from "next/image";
import { PhoneIcon, ShieldCheckIcon, SparklesIcon } from "lucide-react";

import heroImg from "@/assets/hero.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { Reveal } from "@/components/reveal";
import { clinica } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative -mt-16 overflow-hidden bg-indigo-900 pt-28 pb-40 md:-mt-18 md:pt-36 md:pb-52"
    >
      {/* Lavagens de luz: é daqui que vem a profundidade, sem uma única linha. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_78%_-10%,rgba(91,88,232,0.75),transparent_60%),radial-gradient(90%_70%_at_10%_110%,rgba(199,201,255,0.22),transparent_65%),radial-gradient(60%_50%_at_95%_85%,rgba(255,176,32,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
        <Reveal className="flex flex-col items-start">
          <span className="rotulo inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-peri-200 ring-1 ring-white/15 backdrop-blur-sm">
            <SparklesIcon className="size-3.5 text-ambar" aria-hidden="true" />
            {clinica.claim} · {clinica.localidade}
          </span>

          <h1 className="mt-7 text-[2.5rem] leading-[1.04] font-semibold text-white sm:text-[3.1rem] lg:text-[3.25rem]">
            O seu melhor amigo em <span className="realce">boas mãos</span>.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-peri-200/85">
            Consultas sem pressas, urgências atendidas a qualquer hora e uma
            equipa que conhece o seu animal — e a si — pelo nome.
          </p>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <BotaoDemo acao="marcacao" className="w-full sm:w-auto">
              Marcar consulta
            </BotaoDemo>
            <BotaoDemo acao="chamada" tom="vazado-escuro" className="w-full sm:w-auto">
              <PhoneIcon className="size-4" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>
          </div>

          <ul className="mt-8 flex flex-col gap-2.5 text-[0.9rem] text-peri-200/70 sm:flex-row sm:gap-7">
            <li className="flex items-center gap-2">
              <ShieldCheckIcon className="size-4 text-ambar" aria-hidden="true" />
              Resposta no mesmo dia útil
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheckIcon className="size-4 text-ambar" aria-hidden="true" />
              Orçamento antes de qualquer tratamento
            </li>
          </ul>
        </Reveal>

        <Reveal delay={140} className="relative">
          <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/15 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] md:rounded-[2.5rem]">
            <Image
              src={heroImg}
              alt="Uma veterinária a fazer festas na cabeça de um gato malhado, dentro da clínica."
              placeholder="blur"
              preload
              sizes="(min-width: 1024px) 32rem, 100vw"
              className="h-[20rem] w-full object-cover sm:h-[26rem] lg:h-[32rem]"
            />
          </div>

          {/* Cartão flutuante: as urgências são o medo nº 1 de quem tem animais. */}
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_20px_45px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:left-6">
            <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-ambar/15 text-ambar-texto">
              <PhoneIcon className="size-4" aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-ambar ring-2 ring-white"
              />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.9rem] font-semibold text-tinta">
                Urgências 24 horas
              </span>
              <span className="block text-[0.78rem] text-cinza-600">
                Falamos consigo mesmo de madrugada
              </span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
