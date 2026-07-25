import { BarraMovel } from "@/components/barra-movel";
import { Cabecalho } from "@/components/cabecalho";
import { DemoProvider } from "@/components/demo/demo-provider";
import { ComoFunciona } from "@/components/seccoes/como-funciona";
import { CtaFinal } from "@/components/seccoes/cta-final";
import { Equipa } from "@/components/seccoes/equipa";
import { FaixaConfianca } from "@/components/seccoes/faixa-confianca";
import { Faq } from "@/components/seccoes/faq";
import { Hero } from "@/components/seccoes/hero";
import { PorqueNos } from "@/components/seccoes/porque-nos";
import { Rodape } from "@/components/seccoes/rodape";
import { Servicos } from "@/components/seccoes/servicos";
import { Testemunhos } from "@/components/seccoes/testemunhos";

export default function Pagina() {
  return (
    <DemoProvider>
      <a
        href="#conteudo"
        className="sr-only rounded-xl bg-white px-4 py-2 text-sm font-semibold text-indigo-900 shadow-lg focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-100"
      >
        Saltar para o conteúdo
      </a>

      <Cabecalho />

      <main id="conteudo" className="flex-1">
        <Hero />
        <FaixaConfianca />
        <Servicos />
        <PorqueNos />
        <ComoFunciona />
        <Equipa />
        <Testemunhos />
        <Faq />
        <CtaFinal />
      </main>

      <Rodape />

      {/* Espaço para a barra fixa não tapar o fim do rodapé. */}
      <div aria-hidden="true" className="h-20 bg-indigo-950 md:hidden" />
      <BarraMovel />
    </DemoProvider>
  );
}
