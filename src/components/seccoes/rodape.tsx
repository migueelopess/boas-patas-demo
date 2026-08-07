import { ArrowUpRightIcon, MailIcon, MessageCircleIcon, PhoneIcon } from "lucide-react";

import { Logotipo } from "@/components/brand";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { MapaPlaceholder } from "@/components/mapa-placeholder";
import { AUTOR, clinica } from "@/lib/site";

const linkContacto =
  "h-auto justify-start px-0 text-[0.9rem] font-normal text-peri-200/80 hover:translate-y-0 hover:bg-transparent hover:text-white";

export function Rodape() {
  return (
    <footer className="relative overflow-hidden bg-indigo-950 text-peri-200">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_0%,rgba(61,59,214,0.35),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-14">
          <div>
            <Logotipo tom="claro" />
            <p className="mt-6 max-w-xs text-[0.9rem] leading-relaxed text-peri-200/65">
              Clínica de bairro em {clinica.localidade}, a tratar animais como se
              fossem da família desde {clinica.desde}.
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {clinica.redes.map((rede) => (
                <li key={rede.nome}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-[0.75rem] text-peri-200/75 ring-1 ring-white/10">
                    {rede.nome}
                    <span className="text-peri-300/45">{rede.handle}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-[0.72rem] text-peri-300/40">
              Redes sociais fictícias — não existem.
            </p>
          </div>

          <div>
            <h2 className="rotulo text-peri-300">Contactos</h2>

            <address className="mt-5 space-y-5 text-[0.9rem] not-italic text-peri-200/70">
              <p className="leading-relaxed">{clinica.morada}</p>

              <ul className="space-y-1">
                <li>
                  <BotaoDemo acao="chamada" tom="nenhum" className={linkContacto}>
                    <PhoneIcon className="size-4 text-ambar" aria-hidden="true" />
                    {clinica.contacto.telefoneVisivel}
                  </BotaoDemo>
                </li>
                <li>
                  <BotaoDemo acao="whatsapp" tom="nenhum" className={linkContacto}>
                    <MessageCircleIcon className="size-4 text-ambar" aria-hidden="true" />
                    {clinica.contacto.whatsappVisivel}
                  </BotaoDemo>
                </li>
                <li>
                  <BotaoDemo acao="email" tom="nenhum" className={linkContacto}>
                    <MailIcon className="size-4 text-ambar" aria-hidden="true" />
                    {clinica.contacto.emailVisivel}
                  </BotaoDemo>
                </li>
              </ul>
            </address>

            <h2 className="rotulo mt-9 text-peri-300">Horário</h2>
            <dl className="mt-4 space-y-2.5 text-[0.88rem]">
              {clinica.horario.map((linha) => (
                <div key={linha.dias} className="flex justify-between gap-4">
                  <dt className="text-peri-200/55">{linha.dias}</dt>
                  <dd className="text-right text-peri-200/85">{linha.horas}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="rotulo text-peri-300">Onde estamos</h2>
            <div className="mt-5">
              <MapaPlaceholder />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-[0.78rem] text-peri-300/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {clinica.nomeCompleto} — negócio
            fictício. Fotografias de stock (Unsplash).
          </p>

          <p>
            <a
              href={AUTOR.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-ambar-claro underline decoration-ambar-claro/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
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
