import Image from "next/image";

import banhoImg from "@/assets/banho.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { passos } from "@/lib/site";

export function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-28 border-b-2 border-tinta py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Como funciona"
            titulo={
              <>
                Três passos e <em className="font-normal text-garrafa">já está</em>
              </>
            }
            descricao="Sem burocracias, sem telefonemas intermináveis. Marcar uma consulta na Boas Patas demora menos do que passear o cão ao quarteirão."
          />
        </Reveal>

        <ol className="mt-12 grid overflow-hidden md:grid-cols-3">
          {passos.map((passo, i) => (
            <Reveal
              as="li"
              key={passo.numero}
              delay={i * 110}
              className="-mr-px -mb-px border-r border-b border-papel-linha px-0 py-7 md:px-7 md:py-2"
            >
              <span
                aria-hidden="true"
                className="font-display text-[3.2rem] leading-none font-medium text-papel-linha"
              >
                {passo.numero}
              </span>
              <h3 className="titulo-item mt-3 text-[0.9rem] text-tinta">
                {passo.titulo}
              </h3>
              <p className="mt-2.5 max-w-xs text-[0.9rem] leading-relaxed text-tinta-suave">
                {passo.descricao}
              </p>
            </Reveal>
          ))}
        </ol>

        {/* Destaque do serviço de banhos, montado como um anúncio de jornal. */}
        <Reveal delay={80}>
          <div className="mt-12 grid border-2 border-tinta bg-papel-claro md:grid-cols-[1.05fr_1fr]">
            <div className="order-last flex flex-col justify-center p-6 sm:p-9 md:order-first md:p-11">
              <p className="rotulo text-terracota">Também tratamos do resto</p>
              <h3 className="mt-4 font-display text-[1.9rem] leading-[1.1] font-medium text-tinta sm:text-[2.3rem]">
                Banho e tosquia enquanto trata da sua vida
              </h3>
              <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-tinta-suave md:text-[0.95rem]">
                Deixa de manhã, levanta ao fim do dia. Aproveitamos para dar uma
                vista de olhos à pele, às unhas e aos ouvidos — e dizemos-lhe se
                encontrarmos alguma coisa.
              </p>
              <BotaoDemo
                acao="whatsapp"
                variant="outline"
                className="mt-7 w-full bg-ocre text-tinta hover:bg-ocre-claro sm:w-fit"
              >
                Pedir preço por WhatsApp
              </BotaoDemo>
            </div>

            <div className="border-b-2 border-tinta md:border-b-0 md:border-l-2">
              <Image
                src={banhoImg}
                alt="Um golden retriever a ser lavado numa banheira, com espuma no pelo."
                placeholder="blur"
                sizes="(min-width: 768px) 30rem, 100vw"
                className="h-56 w-full object-cover sm:h-72 md:h-full"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
