import Image from "next/image";

import banhoImg from "@/assets/banho.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { passos } from "@/lib/site";

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="scroll-mt-32 bg-teal-50/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Como funciona"
            titulo="Três passos e já está"
            descricao="Sem burocracias, sem telefonemas intermináveis. Marcar uma consulta na Boas Patas demora menos do que passear o cão ao quarteirão."
          />
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-3 md:gap-5">
          {passos.map((passo, i) => (
            <Reveal as="li" key={passo.numero} delay={i * 110} className="relative">
              <div className="h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-teal-100 md:p-7">
                <span className="font-heading text-4xl font-bold text-teal-200">
                  {passo.numero}
                </span>
                <h3 className="mt-3 text-xl font-bold text-teal-900">
                  {passo.titulo}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-teal-800/75">
                  {passo.descricao}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Destaque do serviço de banhos e tosquia. */}
        <Reveal delay={80}>
          <div className="mt-8 grid overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-teal-100 md:mt-10 md:grid-cols-[1.1fr_1fr] md:rounded-[2.5rem]">
            <div className="order-last flex flex-col justify-center p-6 sm:p-9 md:order-first md:p-11">
              <p className="text-xs font-bold tracking-[0.18em] text-coral-600 uppercase">
                Também tratamos do resto
              </p>
              <h3 className="mt-3 text-2xl font-bold text-teal-900 sm:text-3xl">
                Banho e tosquia enquanto trata da sua vida
              </h3>
              <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-teal-800/75 md:text-base">
                Deixa de manhã, levanta ao fim do dia. Aproveitamos para dar uma
                vista de olhos à pele, às unhas e aos ouvidos — e dizemos-lhe se
                encontrarmos alguma coisa.
              </p>
              <BotaoDemo
                acao="whatsapp"
                variant="outline"
                className="mt-6 w-full border-teal-300 bg-white text-teal-800 hover:bg-teal-50 sm:w-fit"
              >
                Pedir preço por WhatsApp
              </BotaoDemo>
            </div>

            <Image
              src={banhoImg}
              alt="Um golden retriever a ser lavado numa banheira, com espuma no pelo."
              placeholder="blur"
              sizes="(min-width: 768px) 30rem, 100vw"
              className="h-56 w-full object-cover sm:h-72 md:h-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
