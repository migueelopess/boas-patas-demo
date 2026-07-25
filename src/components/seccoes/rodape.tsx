import { ArrowUpRightIcon, MailIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";

import { Logotipo } from "@/components/brand";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { MapaPlaceholder } from "@/components/mapa-placeholder";
import { AUTOR, clinica } from "@/lib/site";

const linkContacto =
  "h-auto justify-start border-0 px-0 font-sans text-[0.9rem] tracking-normal text-papel/85 normal-case shadow-none hover:translate-0 hover:bg-transparent hover:text-ocre-claro hover:shadow-none";

export function Rodape() {
  return (
    <footer className="grao bg-tinta text-papel">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-14">
          <div>
            <Logotipo tom="papel" />
            <p className="mt-6 max-w-xs text-[0.875rem] leading-relaxed text-papel/65">
              Clínica de bairro em {clinica.localidade}, a tratar animais como se
              fossem da família desde {clinica.desde}.
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {clinica.redes.map((rede) => (
                <li key={rede.nome}>
                  <span className="inline-flex items-center gap-2 border border-papel/20 px-2.5 py-1.5 text-[0.7rem] text-papel/70">
                    {rede.nome}
                    <span className="text-papel/40">{rede.handle}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-[0.68rem] text-papel/35">
              Redes sociais fictícias — não existem.
            </p>
          </div>

          <div>
            <h2 className="rotulo border-b border-papel/20 pb-3 text-ocre-claro">
              Contactos
            </h2>

            <address className="mt-5 space-y-5 text-[0.875rem] not-italic text-papel/65">
              <p className="leading-relaxed">{clinica.morada}</p>

              <ul className="space-y-1">
                <li>
                  <BotaoDemo acao="chamada" variant="ghost" className={linkContacto}>
                    <PhoneIcon className="size-4 text-ocre-claro" aria-hidden="true" />
                    {clinica.contacto.telefoneVisivel}
                  </BotaoDemo>
                </li>
                <li>
                  <BotaoDemo acao="whatsapp" variant="ghost" className={linkContacto}>
                    <MessageCircleIcon className="size-4 text-ocre-claro" aria-hidden="true" />
                    {clinica.contacto.whatsappVisivel}
                  </BotaoDemo>
                </li>
                <li>
                  <BotaoDemo acao="email" variant="ghost" className={linkContacto}>
                    <MailIcon className="size-4 text-ocre-claro" aria-hidden="true" />
                    {clinica.contacto.emailVisivel}
                  </BotaoDemo>
                </li>
              </ul>
            </address>

            <h2 className="rotulo mt-9 border-b border-papel/20 pb-3 text-ocre-claro">
              Horário
            </h2>
            <dl className="mt-4 space-y-2 text-[0.85rem]">
              {clinica.horario.map((linha) => (
                <div key={linha.dias} className="flex justify-between gap-4">
                  <dt className="text-papel/55">{linha.dias}</dt>
                  <dd className="text-right text-papel/85">{linha.horas}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="rotulo border-b border-papel/20 pb-3 text-ocre-claro">
              Onde estamos
            </h2>
            <div className="mt-5">
              <MapaPlaceholder />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-papel/20 pt-7 text-[0.72rem] text-papel/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {clinica.nomeCompleto} — negócio
            fictício. Fotografias de stock (Unsplash).
          </p>

          <p>
            <a
              href={AUTOR.url}
              className="rotulo inline-flex items-center gap-1.5 text-[0.6rem] text-ocre-claro underline decoration-ocre-claro/40 underline-offset-4 transition-colors hover:text-papel-claro hover:decoration-papel-claro"
            >
              Página de demonstração · Feito por {AUTOR.nome}
              <ArrowUpRightIcon className="size-3" aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
