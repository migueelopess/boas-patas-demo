import { ArrowUpRightIcon, MailIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";

import { Logotipo } from "@/components/brand";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { MapaPlaceholder } from "@/components/mapa-placeholder";
import { AUTOR, clinica } from "@/lib/site";

export function Rodape() {
  return (
    <footer className="bg-teal-950 text-teal-100">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.1fr] lg:gap-12">
          <div>
            <Logotipo tom="claro" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-teal-100/70">
              Clínica de bairro em {clinica.localidade}, a tratar animais como
              se fossem da família desde {clinica.desde}.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {clinica.redes.map((rede) => (
                <li key={rede.nome}>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-teal-100/75">
                    {rede.nome}
                    <span className="text-teal-100/45">{rede.handle}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[0.7rem] text-teal-100/40">
              Redes sociais fictícias — não existem.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-[0.16em] text-teal-300 uppercase">
              Contactos
            </h2>

            <address className="mt-5 space-y-4 text-sm not-italic text-teal-100/75">
              <p className="leading-relaxed">{clinica.morada}</p>

              <ul className="space-y-2">
                <li>
                  <BotaoDemo
                    acao="chamada"
                    variant="ghost"
                    className="h-auto justify-start px-0 text-teal-100/85 shadow-none hover:translate-y-0 hover:bg-transparent hover:text-white"
                  >
                    <PhoneIcon className="size-4 text-teal-400" aria-hidden="true" />
                    {clinica.contacto.telefoneVisivel}
                  </BotaoDemo>
                </li>
                <li>
                  <BotaoDemo
                    acao="whatsapp"
                    variant="ghost"
                    className="h-auto justify-start px-0 text-teal-100/85 shadow-none hover:translate-y-0 hover:bg-transparent hover:text-white"
                  >
                    <MessageCircleIcon className="size-4 text-teal-400" aria-hidden="true" />
                    {clinica.contacto.whatsappVisivel}
                  </BotaoDemo>
                </li>
                <li>
                  <BotaoDemo
                    acao="email"
                    variant="ghost"
                    className="h-auto justify-start px-0 text-teal-100/85 shadow-none hover:translate-y-0 hover:bg-transparent hover:text-white"
                  >
                    <MailIcon className="size-4 text-teal-400" aria-hidden="true" />
                    {clinica.contacto.emailVisivel}
                  </BotaoDemo>
                </li>
              </ul>
            </address>

            <h2 className="mt-8 text-sm font-bold tracking-[0.16em] text-teal-300 uppercase">
              Horário
            </h2>
            <dl className="mt-4 space-y-1.5 text-sm">
              {clinica.horario.map((linha) => (
                <div key={linha.dias} className="flex justify-between gap-4">
                  <dt className="text-teal-100/60">{linha.dias}</dt>
                  <dd className="text-right text-teal-100/85">{linha.horas}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="text-sm font-bold tracking-[0.16em] text-teal-300 uppercase">
              Onde estamos
            </h2>
            <div className="mt-5">
              <MapaPlaceholder />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-teal-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {clinica.nomeCompleto} — negócio
            fictício. Fotografias de stock (Unsplash).
          </p>

          <p>
            <a
              href={AUTOR.url}
              className="inline-flex items-center gap-1 font-semibold text-teal-200 underline underline-offset-4 transition-colors hover:text-white"
            >
              Página de demonstração · Feito por {AUTOR.nome}
              <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
