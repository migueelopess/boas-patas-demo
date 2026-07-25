"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cta, ctaTinta } from "@/lib/estilos";
import { useAvisoDemo } from "@/components/demo/demo-provider";
import { cn } from "@/lib/utils";

/** Campo a preencher à mão: só filete em baixo, como num receituário. */
const campo =
  "mt-1 h-11 rounded-none border-0 border-b border-tinta/35 bg-transparent px-0 text-base text-tinta shadow-none placeholder:text-tinta-fraca/70 focus-visible:border-tinta focus-visible:ring-0 md:text-[0.95rem]";

const rotulo = "rotulo text-[0.55rem] text-tinta-suave";

/**
 * Formulário de marcação. A validação do browser funciona a sério, para dar a
 * sensação certa — mas nada é enviado: o `submit` abre o aviso de demonstração.
 */
export function FormularioMarcacao() {
  const avisar = useAvisoDemo();

  function aoSubmeter(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    avisar("marcacao");
  }

  return (
    <form
      onSubmit={aoSubmeter}
      className="relative border-2 border-tinta bg-papel-claro"
      aria-labelledby="titulo-formulario"
    >
      {/* Picotado no topo, como uma folha arrancada do bloco. */}
      <div
        aria-hidden="true"
        className="h-2 w-full bg-[radial-gradient(circle_at_4px_0,transparent_3.5px,var(--color-tinta)_4px)] [background-size:8px_8px] opacity-25"
      />

      <div className="flex items-baseline justify-between gap-4 border-b border-tinta px-5 pb-4 sm:px-7">
        <h3
          id="titulo-formulario"
          className="font-display text-2xl leading-none font-medium text-tinta"
        >
          Pedir uma marcação
        </h3>
        <span className="rotulo text-[0.5rem] text-tinta-fraca">N.º ____</span>
      </div>

      <div className="px-5 py-6 sm:px-7">
        <p className="text-[0.85rem] text-tinta-suave">
          Respondemos no mesmo dia útil, por telefone ou mensagem.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="nome" className={rotulo}>
              O seu nome
            </Label>
            <Input
              id="nome"
              name="nome"
              required
              autoComplete="name"
              placeholder="Ana Ribeiro"
              className={campo}
            />
          </div>

          <div>
            <Label htmlFor="telefone" className={rotulo}>
              Telefone
            </Label>
            <Input
              id="telefone"
              name="telefone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              placeholder="912 345 678"
              className={campo}
            />
          </div>

          <div>
            <Label htmlFor="animal" className={rotulo}>
              Nome do animal
            </Label>
            <Input
              id="animal"
              name="animal"
              required
              placeholder="Nala"
              className={campo}
            />
          </div>

          <div>
            <Label htmlFor="servico" className={rotulo}>
              Assunto
            </Label>
            <select
              id="servico"
              name="servico"
              defaultValue="consulta"
              className={cn(campo, "w-full appearance-none outline-none")}
            >
              <option value="consulta">Consulta</option>
              <option value="vacinacao">Vacinação</option>
              <option value="cirurgia">Cirurgia</option>
              <option value="banho">Banho e tosquia</option>
              <option value="outro">Outro assunto</option>
            </select>
          </div>
        </div>

        <div className="mt-5">
          <Label htmlFor="mensagem" className={rotulo}>
            Quer contar-nos alguma coisa?{" "}
            <span className="tracking-normal normal-case">(opcional)</span>
          </Label>
          <Textarea
            id="mensagem"
            name="mensagem"
            rows={3}
            placeholder="Anda a coçar-se muito desde a semana passada…"
            className="mt-1 min-h-20 rounded-none border-0 border-b border-tinta/35 bg-transparent px-0 text-base text-tinta shadow-none placeholder:text-tinta-fraca/70 focus-visible:border-tinta focus-visible:ring-0 md:text-[0.95rem]"
          />
        </div>

        <Button
          type="submit"
          className={cn(
            cta,
            ctaTinta,
            "mt-7 w-full bg-garrafa text-papel-claro hover:bg-garrafa-claro"
          )}
        >
          Pedir marcação
        </Button>

        <p className="mt-4 text-center text-[0.72rem] leading-relaxed text-tinta-fraca">
          Este formulário é uma demonstração: ao submeter, nada é enviado nem
          guardado.
        </p>
      </div>
    </form>
  );
}
