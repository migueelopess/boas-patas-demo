"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cta } from "@/components/demo/botao-demo";
import { useAvisoDemo } from "@/components/demo/demo-provider";
import { cn } from "@/lib/utils";

const campo =
  "mt-1.5 h-12 rounded-xl border-teal-200 bg-white text-base text-teal-900 placeholder:text-teal-800/40 md:text-[0.95rem]";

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
      className="rounded-[1.75rem] bg-white p-5 shadow-xl shadow-teal-950/20 sm:p-7"
      aria-labelledby="titulo-formulario"
    >
      <h3
        id="titulo-formulario"
        className="text-xl font-bold text-teal-900 sm:text-2xl"
      >
        Pedir uma marcação
      </h3>
      <p className="mt-1.5 text-sm text-teal-800/70">
        Respondemos no mesmo dia útil, por telefone ou mensagem.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="nome" className="text-sm font-semibold text-teal-900">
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
          <Label
            htmlFor="telefone"
            className="text-sm font-semibold text-teal-900"
          >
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
          <Label
            htmlFor="animal"
            className="text-sm font-semibold text-teal-900"
          >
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
          <Label
            htmlFor="servico"
            className="text-sm font-semibold text-teal-900"
          >
            Assunto
          </Label>
          <select
            id="servico"
            name="servico"
            defaultValue="consulta"
            className={cn(
              campo,
              "w-full appearance-none border px-3 outline-none focus-visible:border-teal-500"
            )}
          >
            <option value="consulta">Consulta</option>
            <option value="vacinacao">Vacinação</option>
            <option value="cirurgia">Cirurgia</option>
            <option value="banho">Banho e tosquia</option>
            <option value="outro">Outro assunto</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <Label
          htmlFor="mensagem"
          className="text-sm font-semibold text-teal-900"
        >
          Quer contar-nos alguma coisa?{" "}
          <span className="font-normal text-teal-800/55">(opcional)</span>
        </Label>
        <Textarea
          id="mensagem"
          name="mensagem"
          rows={3}
          placeholder="Anda a coçar-se muito desde a semana passada…"
          className="mt-1.5 min-h-24 rounded-xl border-teal-200 bg-white text-base text-teal-900 placeholder:text-teal-800/40 md:text-[0.95rem]"
        />
      </div>

      <Button type="submit" className={cn(cta, "mt-6 w-full")}>
        Pedir marcação
      </Button>

      <p className="mt-3 text-center text-xs leading-relaxed text-teal-800/60">
        Este formulário é uma demonstração: ao submeter, nada é enviado nem
        guardado.
      </p>
    </form>
  );
}
