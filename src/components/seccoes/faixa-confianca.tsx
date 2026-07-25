import { Reveal } from "@/components/reveal";
import { numerosDeConfianca } from "@/lib/site";

export function FaixaConfianca() {
  return (
    <section
      aria-label="A clínica em números"
      className="border-y border-teal-100 bg-white"
    >
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4 md:py-12">
        {numerosDeConfianca.map((item, i) => (
          <Reveal as="li" key={item.etiqueta} delay={i * 90} className="text-center">
            <p className="font-heading text-3xl font-bold text-teal-600 md:text-4xl">
              {item.valor}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-teal-900">
              {item.etiqueta}
            </p>
            <p className="mt-0.5 text-xs text-teal-800/60">{item.detalhe}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
