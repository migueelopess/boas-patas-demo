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
        <DialogContent className="rounded-3xl border-teal-100 p-6 sm:max-w-md">
          <DialogHeader>
            <span className="mb-1 grid size-11 place-items-center rounded-2xl bg-teal-50 text-teal-600">
              <PawPrintIcon className="size-5" aria-hidden="true" />
            </span>
            <DialogTitle className="text-xl leading-snug text-teal-900">
              {conteudo?.titulo}
            </DialogTitle>
            <DialogDescription className="text-[0.95rem] leading-relaxed">
              {conteudo?.texto}
            </DialogDescription>
          </DialogHeader>

          <p className="rounded-2xl bg-coral-50 px-4 py-3 text-[0.85rem] leading-relaxed text-coral-700">
            Gosta do que vê? Esta página foi desenhada e construída por{" "}
            <strong className="font-semibold">Miguel Lopes</strong>, freelancer
            de landing pages.
          </p>

          <DialogFooter className="rounded-b-3xl">
            <DialogClose asChild>
              <Button variant="outline" className="h-11 rounded-full px-5">
                Fechar
              </Button>
            </DialogClose>
            <Button asChild className="h-11 rounded-full px-5">
              <a href={AUTOR.url}>Falar com o Miguel</a>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Contexto.Provider>
  );
}
