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

      <header className="border-b-2 border-tinta bg-papel/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-[4.5rem]">
          <a
            href="#inicio"
            className="rounded-[2px]"
            aria-label="Boas Patas, Clínica Veterinária — início"
          >
            <Logotipo />
          </a>

          <nav aria-label="Secções da página" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rotulo border-b-2 border-transparent pb-1 text-tinta-suave transition-colors hover:border-terracota hover:text-tinta"
                  >
                    {item.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <BotaoDemo
              acao="chamada"
              variant="ghost"
              className="hidden h-auto border-0 px-0 text-[0.8rem] tracking-normal text-tinta normal-case shadow-none hover:translate-0 hover:bg-transparent hover:underline hover:shadow-none md:inline-flex"
            >
              <PhoneIcon className="size-4 text-terracota" aria-hidden="true" />
              {clinica.contacto.telefoneVisivel}
            </BotaoDemo>

            <BotaoDemo
              acao="marcacao"
              className="h-10 bg-garrafa px-4 text-[0.7rem] text-papel-claro hover:bg-garrafa-claro md:h-11 md:px-5 md:text-[0.75rem]"
            >
              Marcar<span className="hidden sm:inline">&nbsp;consulta</span>
            </BotaoDemo>
          </div>
        </div>
      </header>
    </div>
  );
}
