import { PhoneIcon } from "lucide-react";

import { Logotipo } from "@/components/brand";
import { FaixaDemo } from "@/components/faixa-demo";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { clinica } from "@/lib/site";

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

      {/* O cabeçalho assenta sobre o hero escuro: vidro translúcido, sem barra
          de separação dura. */}
      <header className="bg-indigo-900/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-18">
          <a
            href="#inicio"
            className="rounded-xl"
            aria-label="Boas Patas, Clínica Veterinária — início"
          >
            <Logotipo tom="claro" />
          </a>

          <nav aria-label="Secções da página" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full bg-white/5 p-1 ring-1 ring-white/10">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block rounded-full px-4 py-2 text-[0.85rem] font-medium text-peri-200 transition-colors hover:bg-white/10 hover:text-white"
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
              tom="nenhum"
              className="hidden h-10 px-3 text-[0.85rem] font-medium text-peri-200 hover:bg-white/10 hover:text-white md:inline-flex"
            >
              <PhoneIcon className="size-4" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>

            <BotaoDemo acao="marcacao" className="h-10 px-4 text-[0.85rem] md:h-11 md:px-5">
              <span className="sm:hidden">Marcar</span>
              <span className="hidden sm:inline">Marcar consulta</span>
            </BotaoDemo>
          </div>
        </div>
      </header>
    </div>
  );
}
