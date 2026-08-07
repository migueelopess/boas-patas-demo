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
import { cta, ctaCheio, ctaVazado } from "@/lib/estilos";
import { cn } from "@/lib/utils";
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
        <DialogContent className="gap-0 rounded-[1.5rem] bg-white p-0 ring-1 ring-linha shadow-[0_40px_90px_-40px_rgba(20,20,43,0.7)] sm:max-w-md">
          <DialogHeader className="px-6 pt-7 pb-5 sm:px-7">
            <span className="rotulo inline-flex w-fit items-center gap-2 rounded-full bg-peri-50 px-3 py-1.5 text-[0.62rem] text-indigo-700 ring-1 ring-peri-100">
              <PawPrintIcon className="size-3.5" aria-hidden="true" />
              Aviso de demonstração
            </span>
            <DialogTitle className="mt-4 text-[1.4rem] leading-[1.18] font-semibold text-tinta">
              {conteudo?.titulo}
            </DialogTitle>
            <DialogDescription className="mt-2.5 text-[0.92rem] leading-relaxed text-cinza-600">
              {conteudo?.texto}
            </DialogDescription>
          </DialogHeader>

          <p className="mx-6 rounded-2xl bg-peri-50 px-5 py-4 text-[0.85rem] leading-relaxed text-cinza-700 ring-1 ring-peri-100 sm:mx-7">
            Gosta do que vê? Esta página foi desenhada e construída por{" "}
            <strong className="font-semibold text-tinta">Miguel Lopes</strong>,
            freelancer de landing pages.
          </p>

          <DialogFooter className="m-0 flex-row justify-end gap-3 rounded-none border-0 bg-transparent px-6 py-6 sm:px-7">
            <DialogClose asChild>
              <Button className={cn(cta, ctaVazado, "h-11 px-5 text-[0.85rem]")}>
                Fechar
              </Button>
            </DialogClose>
            <Button asChild className={cn(cta, ctaCheio, "h-11 px-5 text-[0.85rem]")}>
              <a href={AUTOR.url} target="_blank" rel="noopener noreferrer">
                Falar com o Miguel
              </a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Contexto.Provider>
  );
}
