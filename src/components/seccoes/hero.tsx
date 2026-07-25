import Image from "next/image";
import { ClockIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";

import heroImg from "@/assets/hero.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { Reveal } from "@/components/reveal";
import { clinica } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-cream">
      {/* Manchas de cor da marca, muito suaves. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 size-[26rem] rounded-full bg-teal-200/40 blur-3xl md:size-[36rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -left-32 size-[22rem] rounded-full bg-coral-100/60 blur-3xl md:size-[30rem]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pt-12 pb-16 sm:px-6 md:pt-20 md:pb-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
        <Reveal className="flex flex-col items-start">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-200/70 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal-700 shadow-sm">
            <span className="size-1.5 rounded-full bg-coral-500" aria-hidden="true" />
            {clinica.claim} · {clinica.localidade}
          </p>

          <h1 className="mt-5 text-[2.3rem] leading-[1.05] font-bold text-teal-900 sm:text-5xl md:text-6xl lg:text-[3.4rem]">
            O seu melhor amigo{" "}
            <span className="relative whitespace-nowrap">
              em boas mãos
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-coral-300 md:-bottom-2 md:h-3.5"
              >
                <path
                  d="M2 9c48-6 105-8 148-6 40 2 84 5 148 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-teal-800/85 md:text-xl">
            Consultas sem pressas, urgências atendidas a qualquer hora e uma
            equipa que conhece o seu animal — e a si — pelo nome.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <BotaoDemo acao="marcacao" className="w-full sm:w-auto">
              Marcar consulta
            </BotaoDemo>
            <BotaoDemo
              acao="chamada"
              variant="outline"
              className="w-full border-teal-300 bg-white text-teal-800 hover:bg-teal-50 sm:w-auto"
            >
              <PhoneIcon className="size-4" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-teal-800/75">
            <li className="inline-flex items-center gap-2">
              <ClockIcon className="size-4 text-teal-500" aria-hidden="true" />
              Resposta no mesmo dia útil
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheckIcon className="size-4 text-teal-500" aria-hidden="true" />
              Orçamento antes de qualquer tratamento
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-teal-900/10 ring-1 ring-teal-900/5 md:rounded-[2.75rem]">
            <Image
              src={heroImg}
              alt="Uma veterinária a fazer festas na cabeça de um gato malhado, dentro da clínica."
              placeholder="blur"
              preload
              sizes="(min-width: 1024px) 46rem, 100vw"
              className="h-[19rem] w-full object-cover sm:h-[24rem] lg:h-[32rem]"
            />
          </div>

          {/* Cartão flutuante: reforça as urgências, que é o medo nº 1 de quem tem animais. */}
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-lg shadow-teal-900/10 ring-1 ring-teal-900/5 backdrop-blur sm:left-6 md:-bottom-6">
            <span className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-coral-100 text-coral-700">
              <PhoneIcon className="size-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-teal-900">
                Urgências 24 horas
              </span>
              <span className="block text-xs text-teal-700/75">
                Falamos consigo mesmo de madrugada
              </span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
