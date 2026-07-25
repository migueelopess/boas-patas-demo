import Image from "next/image";
import {
  BathIcon,
  NfcIcon,
  ScissorsIcon,
  SirenIcon,
  StethoscopeIcon,
  SyringeIcon,
} from "lucide-react";

import consultaImg from "@/assets/consulta.jpg";
import { Reveal } from "@/components/reveal";
import { TituloSeccao } from "@/components/titulo-seccao";
import { servicos, type Servico } from "@/lib/site";
import { cn } from "@/lib/utils";

const icones: Record<Servico["icone"], React.ElementType> = {
  estetoscopio: StethoscopeIcon,
  seringa: SyringeIcon,
  bisturi: ScissorsIcon,
  urgencia: SirenIcon,
  banho: BathIcon,
  chip: NfcIcon,
};

/**
 * Bento: as células não têm todas o mesmo peso, e é isso que dá ritmo.
 * As larguras estão escolhidas para cada linha fechar certa — em duas
 * colunas e em quatro.
 */
const formato: Record<string, string> = {
  consultas: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  urgencias: "sm:col-span-2 lg:col-span-2",
  banhos: "lg:col-span-2",
  identificacao: "lg:col-span-2",
};

export function Servicos() {
  return (
    <section id="servicos" className="seccao scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <TituloSeccao
            etiqueta="O que fazemos"
            titulo={
              <>
                Tudo o que o seu animal precisa, na mesma porta
              </>
            }
            descricao="Da vacina anual à urgência de domingo à noite. Sem andar de clínica em clínica, sem repetir a história toda de cada vez."
          />
        </Reveal>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {servicos.map((servico, i) => {
            const Icone = icones[servico.icone];
            const destaque = servico.icone === "urgencia";
            const largo = servico.id === "consultas";

            return (
              <Reveal
                as="li"
                key={servico.id}
                delay={(i % 3) * 90}
                className={cn(formato[servico.id])}
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 md:p-7",
                    destaque
                      ? "bg-indigo-900 text-white shadow-[0_24px_50px_-28px_rgba(30,27,75,0.9)] hover:shadow-[0_32px_60px_-28px_rgba(30,27,75,0.95)]"
                      : "bg-peri-50 ring-1 ring-peri-100 hover:bg-white hover:shadow-[0_24px_50px_-30px_rgba(20,20,43,0.4)] hover:ring-peri-200"
                  )}
                >
                  {destaque ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_100%_at_100%_0%,rgba(91,88,232,0.85),transparent_65%),radial-gradient(50%_60%_at_0%_100%,rgba(255,176,32,0.22),transparent_70%)]"
                    />
                  ) : null}

                  <span
                    className={cn(
                      "relative grid size-11 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-110",
                      destaque
                        ? "bg-white/12 text-ambar ring-1 ring-white/20"
                        : "bg-white text-indigo-600 ring-1 ring-peri-100"
                    )}
                  >
                    <Icone className="size-5" aria-hidden="true" />
                  </span>

                  {/* A célula grande do bento pede imagem: sem ela, ficava um
                      vazio no meio do cartão. Em ecrãs largos estica-se para
                      empurrar o texto até ao fundo. */}
                  {largo ? (
                    <div className="relative mt-6 h-44 min-h-0 overflow-hidden rounded-2xl sm:h-52 lg:h-auto lg:flex-1">
                      <Image
                        src={consultaImg}
                        alt="Um husky de olhos azuis, calmo, a olhar para a câmara."
                        placeholder="blur"
                        fill
                        sizes="(min-width: 1024px) 34rem, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}

                  {/* Título e texto andam juntos: na célula alta descem os dois
                      para o fundo, e o ícone fica lá em cima sozinho. */}
                  <div className="relative mt-5">
                    <h3
                      className={cn(
                        "font-semibold",
                        largo ? "text-xl lg:text-3xl" : "text-lg",
                        destaque ? "text-white" : "text-tinta"
                      )}
                    >
                      {servico.titulo}
                    </h3>

                    <p
                      className={cn(
                        "mt-2.5 text-[0.9rem] leading-relaxed",
                        largo && "lg:max-w-sm lg:text-[0.95rem]",
                        destaque ? "text-peri-200/85" : "text-cinza-600"
                      )}
                    >
                      {servico.descricao}
                    </p>

                    {destaque ? (
                      <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-ambar/15 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.1em] text-ambar-claro uppercase">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-ambar"
                        />
                        Sempre a atender
                      </span>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
