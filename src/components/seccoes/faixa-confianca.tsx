import { Reveal } from "@/components/reveal";
import { numerosDeConfianca, servicos } from "@/lib/site";

const fita = [...servicos.map((s) => s.titulo), "Cães", "Gatos", "Aves", "Exóticos"];

export function FaixaConfianca() {
  return (
    <section aria-label="A clínica em números" className="border-y-2 border-tinta">
      {/* Fita corrida, como o letreiro de uma montra. Parada em prefers-reduced-motion. */}
      <div className="grao overflow-hidden border-b border-tinta bg-garrafa py-2.5">
        <div className="fita-animada flex w-max gap-8 pr-8">
          {[0, 1].map((volta) => (
            <ul
              key={volta}
              aria-hidden={volta === 1 ? "true" : undefined}
              className="flex shrink-0 items-center gap-8"
            >
              {fita.map((item) => (
                <li
                  key={item}
                  className="rotulo flex shrink-0 items-center gap-8 text-[0.6rem] text-ocre-palido"
                >
                  {item}
                  <span aria-hidden="true" className="text-ocre">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* As celas levam todas filete à direita e em baixo; o `overflow-hidden`
          come os que sobram nas margens. */}
      <ul className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden md:grid-cols-4">
        {numerosDeConfianca.map((item, i) => (
          <Reveal
            as="li"
            key={item.etiqueta}
            delay={i * 90}
            className="-mr-px -mb-px border-r border-b border-papel-linha px-4 py-7 text-center sm:px-6 md:py-9"
          >
            <p className="font-display text-[2.1rem] leading-none font-medium text-garrafa md:text-[2.6rem]">
              {item.valor}
            </p>
            <p className="rotulo mt-3 text-[0.6rem] text-tinta">{item.etiqueta}</p>
            <p className="mt-1.5 text-[0.75rem] text-tinta-fraca">{item.detalhe}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
