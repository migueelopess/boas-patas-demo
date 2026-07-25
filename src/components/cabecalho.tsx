import { PhoneIcon } from "lucide-react";

import { Logotipo } from "@/components/brand";
import { FaixaDemo } from "@/components/faixa-demo";
import { BotaoDemo } from "@/components/demo/botao-demo";

const navegacao = [
  { href: "#servicos", texto: "Serviços" },
  { href: "#equipa", texto: "Equipa" },
  { href: "#testemunhos", texto: "Testemunhos" },
  { href: "#faq", texto: "Perguntas" },
];

export function Cabecalho() {
  return (
    <div className="sticky top-0 z-50">
      <FaixaDemo />

      <header className="border-b border-teal-100/70 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-16">
          <a
            href="#inicio"
            className="rounded-lg"
            aria-label="Boas Patas, Clínica Veterinária — início"
          >
            <Logotipo />
          </a>

          <nav aria-label="Secções da página" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-full px-3 py-2 text-sm font-medium text-teal-800/80 transition-colors hover:bg-teal-50 hover:text-teal-900"
                  >
                    {item.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <BotaoDemo
              acao="chamada"
              variant="ghost"
              className="hidden h-10 px-3 text-teal-800 shadow-none hover:bg-teal-50 lg:inline-flex"
            >
              <PhoneIcon className="size-4" aria-hidden="true" />
              210 000 000
            </BotaoDemo>

            <BotaoDemo acao="marcacao" className="h-10 px-4 text-sm md:h-11 md:px-5">
              Marcar consulta
            </BotaoDemo>
          </div>
        </div>
      </header>
    </div>
  );
}
