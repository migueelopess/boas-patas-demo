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
      className="seccao relative scroll-mt-28 overflow-hidden bg-indigo-900"
    >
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
        className="absolute inset-0 bg-[radial-gradient(90%_80%_at_15%_0%,rgba(30,27,75,0.97),rgba(30,27,75,0.88)_45%,rgba(23,21,63,0.94)),radial-gradient(60%_60%_at_100%_100%,rgba(91,88,232,0.5),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <span className="rotulo inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-peri-200 ring-1 ring-white/15">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ambar" />
            Vamos lá então
          </span>

          <h2 className="mt-6 text-[2.2rem] leading-[1.05] font-semibold text-white sm:text-[2.8rem] md:text-[3.1rem]">
            Traga-o cá. Nós tratamos do resto.
          </h2>

          <p className="mt-5 max-w-md text-base leading-relaxed text-peri-200/85">
            Preencha o formulário ou fale connosco já. Se for urgente, ligue —
            atendemos a qualquer hora, todos os dias do ano.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BotaoDemo acao="chamada" className="w-full sm:w-auto">
              <PhoneIcon className="size-4" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>
            <BotaoDemo acao="whatsapp" tom="vazado-escuro" className="w-full sm:w-auto">
              <MessageCircleIcon className="size-4" aria-hidden="true" />
              WhatsApp
            </BotaoDemo>
          </div>

          <dl className="mt-10 grid gap-6 border-t border-white/12 pt-8 text-[0.9rem] sm:grid-cols-2">
            <div>
              <dt className="rotulo text-peri-300">Onde estamos</dt>
              <dd className="mt-2.5 text-peri-200/80">{clinica.morada}</dd>
            </div>
            <div>
              <dt className="rotulo text-peri-300">Quando abrimos</dt>
              <dd className="mt-2.5 text-peri-200/80">
                {clinica.horario[0].dias.toLowerCase()}, {clinica.horario[0].horas}
                <br />
                {clinica.horario[1].dias.toLowerCase()}, {clinica.horario[1].horas}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={140}>
          <FormularioMarcacao />
        </Reveal>
      </div>
    </section>
  );
}
