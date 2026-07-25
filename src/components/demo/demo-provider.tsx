"use client";

import * as React from "react";
import { PawPrintIcon } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AUTOR } from "@/lib/site";

export type AcaoDemo = "marcacao" | "chamada" | "whatsapp" | "email";

const mensagens: Record<AcaoDemo, { titulo: string; texto: string }> = {
  marcacao: {
    titulo: "Nada foi enviado — isto é uma demonstração",
    texto:
      "Num site a sério, este formulário criaria já a marcação e enviaria a confirmação por email. Aqui não: a Boas Patas é uma clínica inventada, criada para mostrar trabalho de portefólio.",
  },
  chamada: {
    titulo: "Este número não existe",
    texto:
      "O contacto telefónico é fictício, por isso o botão não liga a ninguém. Numa clínica real, tocaria mesmo — e alguém atenderia do outro lado.",
  },
  whatsapp: {
    titulo: "Não há WhatsApp do outro lado",
    texto:
      "O número de WhatsApp é inventado. Num site de cliente, este botão abriria a conversa já com uma mensagem preenchida.",
  },
  email: {
    titulo: "Este endereço é fictício",
    texto:
      "O email da Boas Patas não existe. Foi criado apenas para esta demonstração ficar credível.",
  },
};

const Contexto = React.createContext<(acao: AcaoDemo) => void>(() => {});

/** Abre o aviso de demonstração. Usar em qualquer botão ou formulário. */
export function useAvisoDemo() {
  return React.useContext(Contexto);
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [acao, setAcao] = React.useState<AcaoDemo | null>(null);
  const abrir = React.useCallback((a: AcaoDemo) => setAcao(a), []);

  const conteudo = acao ? mensagens[acao] : null;

  return (
    <Contexto.Provider value={abrir}>
      {children}

      <Dialog open={acao !== null} onOpenChange={(aberto) => !aberto && setAcao(null)}>
        <DialogContent className="gap-0 rounded-none border-2 border-tinta bg-papel-claro p-0 ring-0 shadow-[8px_8px_0_0_var(--color-garrafa)] sm:max-w-md">
          <DialogHeader className="border-b border-tinta px-6 py-5">
            <span className="rotulo flex items-center gap-2 text-[0.55rem] text-terracota">
              <PawPrintIcon className="size-3.5" aria-hidden="true" />
              Aviso de demonstração
            </span>
            <DialogTitle className="mt-3 font-display text-[1.6rem] leading-[1.12] font-medium text-tinta">
              {conteudo?.titulo}
            </DialogTitle>
            <DialogDescription className="mt-2 text-[0.9rem] leading-relaxed text-tinta-suave">
              {conteudo?.texto}
            </DialogDescription>
          </DialogHeader>

          <p className="border-b border-tinta bg-ocre-palido/60 px-6 py-4 text-[0.85rem] leading-relaxed text-tinta">
            Gosta do que vê? Esta página foi desenhada e construída por{" "}
            <strong className="font-semibold">Miguel Lopes</strong>, freelancer
            de landing pages.
          </p>

          <DialogFooter className="m-0 flex-row justify-end gap-3 rounded-none border-0 bg-transparent px-6 py-5">
            <DialogClose asChild>
              <Button
                variant="outline"
                className="h-11 rounded-[3px] border-2 border-tinta bg-transparent px-5 text-[0.75rem] font-bold tracking-[0.14em] uppercase hover:bg-papel-fundo"
              >
                Fechar
              </Button>
            </DialogClose>
            <Button
              asChild
              className="h-11 rounded-[3px] border-2 border-tinta bg-garrafa px-5 text-[0.75rem] font-bold tracking-[0.14em] text-papel-claro uppercase shadow-[3px_3px_0_0_var(--color-tinta)] hover:bg-garrafa-claro"
            >
              <a href={AUTOR.url}>Falar com o Miguel</a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Contexto.Provider>
  );
}
