import { PhoneIcon } from "lucide-react";

import { BotaoDemo } from "@/components/demo/botao-demo";

/** Barra de ação fixa no fundo, só em telemóvel — onde a maioria vai abrir. */
export function BarraMovel() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-tinta bg-papel px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
      <div className="flex items-center gap-2.5">
        <BotaoDemo
          acao="chamada"
          variant="outline"
          aria-label="Ligar para a clínica"
          className="size-12 shrink-0 bg-ocre px-0 text-tinta hover:bg-ocre-claro"
        >
          <PhoneIcon className="size-5" aria-hidden="true" />
        </BotaoDemo>
        <BotaoDemo
          acao="marcacao"
          className="flex-1 bg-garrafa text-papel-claro hover:bg-garrafa-claro"
        >
          Marcar consulta
        </BotaoDemo>
      </div>
    </div>
  );
}
