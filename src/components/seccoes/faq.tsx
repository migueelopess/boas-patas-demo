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
    <section id="faq" className="scroll-mt-32 bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <TituloSeccao
            etiqueta="Perguntas frequentes"
            titulo="As dúvidas que nos fazem ao telefone"
            descricao="Se a sua não estiver aqui, ligue e pergunte. Não cobramos nada por responder."
          />

          <BotaoDemo
            acao="chamada"
            variant="outline"
            className="mt-7 w-full border-teal-300 bg-white text-teal-800 hover:bg-teal-50 sm:w-fit"
          >
            Falar com a clínica
          </BotaoDemo>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="gap-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.pergunta}
                value={`faq-${i}`}
                className="rounded-2xl border border-teal-100 bg-cream px-5 not-last:border-b md:px-6"
              >
                <AccordionTrigger className="gap-4 py-5 text-base font-semibold text-teal-900 hover:no-underline md:text-lg **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-teal-500">
                  {faq.pergunta}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-teal-800/80">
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
