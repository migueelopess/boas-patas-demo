import { PhoneIcon } from "lucide-react";

import { BotaoDemo } from "@/components/demo/botao-demo";

/** Barra de ação fixa no fundo, só em telemóvel — onde a maioria vai abrir. */
export function BarraMovel() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-teal-100 bg-white/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2">
        <BotaoDemo
          acao="chamada"
          variant="outline"
          aria-label="Ligar para a clínica"
          className="size-12 shrink-0 border-teal-300 px-0 text-teal-800"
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
