import Image from "next/image";

import banhoImg from "@/assets/banho.jpg";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { passos } from "@/lib/site";

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="seccao scroll-mt-28 bg-peri-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            centrado
            etiqueta="Como funciona"
            titulo="Três passos e já está"
            descricao="Sem burocracias, sem telefonemas intermináveis. Marcar uma consulta na Boas Patas demora menos do que passear o cão ao quarteirão."
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Fio que liga os três passos, só no desktop. */}
          <div
            aria-hidden="true"
            className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-linear-to-r from-transparent via-peri-300 to-transparent md:block"
          />

          <ol className="relative grid gap-8 md:grid-cols-3 md:gap-6">
            {passos.map((passo, i) => (
              <Reveal
                as="li"
                key={passo.numero}
                delay={i * 120}
                className="text-center md:px-4"
              >
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-white font-display text-lg font-semibold text-indigo-600 shadow-[0_14px_30px_-16px_rgba(61,59,214,0.7)] ring-1 ring-peri-100">
                  {passo.numero}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-tinta">
                  {passo.titulo}
                </h3>
                <p className="mx-auto mt-2.5 max-w-xs text-[0.9rem] leading-relaxed text-cinza-600">
                  {passo.descricao}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Destaque dos banhos, em painel largo com imagem sangrada. */}
        <Reveal delay={80}>
          <div className="mt-16 grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_70px_-40px_rgba(20,20,43,0.5)] ring-1 ring-linha md:mt-20 md:grid-cols-[1.05fr_1fr] md:rounded-[2rem]">
            <div className="order-last flex flex-col justify-center p-7 sm:p-10 md:order-first md:p-12">
              <span className="rotulo text-indigo-700">
                Também tratamos do resto
              </span>
              <h3 className="mt-4 text-[1.7rem] leading-[1.15] font-semibold text-tinta sm:text-[2.1rem]">
                Banho e tosquia enquanto trata da sua vida
              </h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-cinza-600">
                Deixa de manhã, levanta ao fim do dia. Aproveitamos para dar uma
                vista de olhos à pele, às unhas e aos ouvidos — e dizemos-lhe se
                encontrarmos alguma coisa.
              </p>
              <BotaoDemo
                acao="whatsapp"
                tom="vazado"
                className="mt-7 w-full sm:w-fit"
              >
                Pedir preço por WhatsApp
              </BotaoDemo>
            </div>

            <Image
              src={banhoImg}
              alt="Um golden retriever a ser lavado numa banheira, com espuma no pelo."
              placeholder="blur"
              sizes="(min-width: 768px) 30rem, 100vw"
              className="h-60 w-full object-cover sm:h-80 md:h-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
