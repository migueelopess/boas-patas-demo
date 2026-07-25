import { Reveal } from "@/components/reveal";
import { numerosDeConfianca } from "@/lib/site";

/**
 * Painel de números que cavalga a fronteira entre o hero escuro e o branco.
 * É o primeiro sinal de profundidade da página.
 */
export function FaixaConfianca() {
  return (
    <section aria-label="A clínica em números" className="relative z-10 -mt-28 md:-mt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <ul className="grid grid-cols-2 gap-y-8 rounded-[1.75rem] bg-white px-6 py-9 shadow-[0_30px_70px_-35px_rgba(20,20,43,0.45)] ring-1 ring-linha md:grid-cols-4 md:gap-y-0 md:rounded-[2rem] md:px-4 md:py-11">
            {numerosDeConfianca.map((item) => (
              <li
                key={item.etiqueta}
                className="px-2 text-center md:not-last:border-r md:border-linha md:px-6"
              >
                <p className="font-display text-[1.9rem] leading-none font-semibold tracking-[-0.04em] text-indigo-600 md:text-[2.4rem]">
                  {item.valor}
                </p>
                <p className="mt-2.5 text-[0.85rem] font-semibold text-tinta">
                  {item.etiqueta}
                </p>
                <p className="mt-1 text-[0.78rem] text-cinza-400">{item.detalhe}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
