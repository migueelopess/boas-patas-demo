import Image from "next/image";
import { MessageCircleIcon, PhoneIcon } from "lucide-react";

import ctaImg from "@/assets/cta.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { FormularioMarcacao } from "@/components/formulario-marcacao";
import { Reveal } from "@/components/reveal";
import { clinica } from "@/lib/site";

export function CtaFinal() {
  return (
    <section
      id="marcar"
      className="grao relative scroll-mt-28 overflow-hidden border-b-2 border-tinta bg-garrafa-escuro"
    >
      <Image
        src={ctaImg}
        alt=""
        aria-hidden="true"
        placeholder="blur"
        sizes="100vw"
        className="absolute inset-0 size-full object-cover opacity-15 mix-blend-luminosity"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="rotulo flex items-center gap-2.5 text-ocre-claro">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-ocre-claro" />
            Vamos lá então
          </p>

          <h2 className="mt-6 font-display text-[2.2rem] leading-[1.05] font-medium text-papel-claro sm:text-[2.8rem] md:text-[3.2rem]">
            Traga-o cá.
            <br />
            <em className="font-normal text-ocre-claro">Nós tratamos do resto.</em>
          </h2>

          <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-papel/80 md:text-base">
            Preencha o formulário ou fale connosco já. Se for urgente, ligue —
            atendemos a qualquer hora, todos os dias do ano.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoDemo
              acao="chamada"
              className="w-full border-tinta bg-ocre text-tinta hover:bg-ocre-claro sm:w-auto"
            >
              <PhoneIcon className="size-4" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>
            <BotaoDemo
              acao="whatsapp"
              variant="outline"
              tom="papel"
              className="w-full bg-transparent hover:bg-garrafa sm:w-auto"
            >
              <MessageCircleIcon className="size-4" aria-hidden="true" />
              WhatsApp
            </BotaoDemo>
          </div>

          <dl className="mt-10 grid gap-5 border-t border-ocre-claro/25 pt-7 text-[0.85rem] sm:grid-cols-2">
            <div>
              <dt className="rotulo text-[0.55rem] text-ocre-claro">Onde estamos</dt>
              <dd className="mt-2 text-papel/80">{clinica.morada}</dd>
            </div>
            <div>
              <dt className="rotulo text-[0.55rem] text-ocre-claro">Quando abrimos</dt>
              <dd className="mt-2 text-papel/80">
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
