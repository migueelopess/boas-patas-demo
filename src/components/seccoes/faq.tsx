import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BotaoDemo } from "@/components/demo/botao-demo";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { faqs } from "@/lib/site";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-28 border-b-2 border-tinta py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <TituloSeccao
            etiqueta="Perguntas frequentes"
            titulo={
              <>
                As dúvidas que nos fazem{" "}
                <em className="font-normal text-garrafa">ao telefone</em>
              </>
            }
            descricao="Se a sua não estiver aqui, ligue e pergunte. Não cobramos nada por responder."
          />

          <BotaoDemo
            acao="chamada"
            variant="outline"
            className="mt-8 w-full bg-ocre text-tinta hover:bg-ocre-claro sm:w-fit"
          >
            Falar com a clínica
          </BotaoDemo>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="border-t border-tinta">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.pergunta}
                value={`faq-${i}`}
                className="border-b border-papel-linha not-last:border-b"
              >
                <AccordionTrigger className="items-center gap-5 py-5 text-left hover:no-underline **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-terracota">
                  <span
                    aria-hidden="true"
                    className="font-display text-base font-medium text-tinta-fraca"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-lg leading-snug font-medium text-tinta md:text-xl">
                    {faq.pergunta}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-9 text-[0.9rem] leading-relaxed text-tinta-suave md:text-[0.95rem]">
                  {faq.resposta}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
