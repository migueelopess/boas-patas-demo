import Image from "next/image";
import { MessageCircleIcon, PhoneIcon } from "lucide-react";

import ctaImg from "@/assets/cta.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { FormularioMarcacao } from "@/components/formulario-marcacao";
import { Reveal } from "@/components/reveal";
import { clinica } from "@/lib/site";

export function CtaFinal() {
  return (
    <section id="marcar" className="relative scroll-mt-32 overflow-hidden bg-teal-900">
      <Image
        src={ctaImg}
        alt=""
        aria-hidden="true"
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 size-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-teal-900 via-teal-900/95 to-teal-800/85"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="text-xs font-bold tracking-[0.18em] text-teal-200 uppercase">
            Vamos lá então
          </p>
          <h2 className="mt-3 text-3xl leading-[1.1] font-bold text-cream sm:text-4xl md:text-[2.9rem]">
            Traga-o cá. Nós tratamos do resto.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-teal-100/85 md:text-lg">
            Preencha o formulário ou fale connosco já. Se for urgente, ligue —
            atendemos a qualquer hora, todos os dias do ano.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoDemo
              acao="chamada"
              className="w-full bg-coral-500 text-white hover:bg-coral-600 sm:w-auto"
            >
              <PhoneIcon className="size-4" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>
            <BotaoDemo
              acao="whatsapp"
              variant="outline"
              className="w-full border-teal-300/50 bg-white/10 text-cream backdrop-blur hover:bg-white/20 hover:text-white sm:w-auto"
            >
              <MessageCircleIcon className="size-4" aria-hidden="true" />
              WhatsApp
            </BotaoDemo>
          </div>

          <dl className="mt-9 grid gap-4 border-t border-white/15 pt-7 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-cream">Onde estamos</dt>
              <dd className="mt-1 text-teal-100/75">{clinica.morada}</dd>
            </div>
            <div>
              <dt className="font-semibold text-cream">Quando abrimos</dt>
              <dd className="mt-1 text-teal-100/75">
                {clinica.horario[0].dias.toLowerCase()}, {clinica.horario[0].horas}
                <br />
                {clinica.horario[1].dias.toLowerCase()}, {clinica.horario[1].horas}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={120}>
          <FormularioMarcacao />
        </Reveal>
      </div>
    </section>
  );
}
