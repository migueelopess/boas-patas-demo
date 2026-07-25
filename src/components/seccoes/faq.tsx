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
    <section id="faq" className="seccao scroll-mt-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <TituloSeccao
            etiqueta="Perguntas frequentes"
            titulo="As dúvidas que nos fazem ao telefone"
            descricao="Se a sua não estiver aqui, ligue e pergunte. Não cobramos nada por responder."
          />

          <BotaoDemo acao="chamada" tom="vazado" className="mt-8 w-full sm:w-fit">
            Falar com a clínica
          </BotaoDemo>
        </Reveal>

        <Reveal delay={100}>
          <Accordion type="single" collapsible className="gap-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.pergunta}
                value={`faq-${i}`}
                className="rounded-2xl bg-peri-50 px-5 ring-1 ring-peri-100 not-last:border-b-0 md:px-6"
              >
                <AccordionTrigger className="items-center gap-4 py-5 text-left text-base font-semibold text-tinta hover:no-underline md:text-lg **:data-[slot=accordion-trigger-icon]:size-5 **:data-[slot=accordion-trigger-icon]:text-indigo-500">
                  {faq.pergunta}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[0.9rem] leading-relaxed text-cinza-600 md:text-[0.95rem]">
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
