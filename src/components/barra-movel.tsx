import { PhoneIcon } from "lucide-react";

import { BotaoDemo } from "@/components/demo/botao-demo";

/** Barra de ação fixa no fundo, só em telemóvel — onde a maioria vai abrir. */
export function BarraMovel() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-white/85 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-18px_rgba(20,20,43,0.5)] ring-1 ring-linha backdrop-blur-xl md:hidden">
      <div className="flex items-center gap-2.5">
        <BotaoDemo
          acao="chamada"
          tom="vazado"
          aria-label="Ligar para a clínica"
          className="size-12 shrink-0 px-0"
        >
          <PhoneIcon className="size-5" aria-hidden="true" />
        </BotaoDemo>
        <BotaoDemo acao="marcacao" className="flex-1">
          Marcar consulta
        </BotaoDemo>
      </div>
    </div>
  );
}
