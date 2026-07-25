"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cta, ctaCheio } from "@/lib/estilos";
import { useAvisoDemo } from "@/components/demo/demo-provider";
import { cn } from "@/lib/utils";

const campo =
  "mt-2 h-12 rounded-xl border-0 bg-peri-50 px-4 text-base text-tinta ring-1 ring-peri-100 transition-shadow placeholder:text-cinza-400 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-indigo-500 md:text-[0.95rem]";

const rotulo = "text-[0.8rem] font-semibold text-tinta";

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
      className="rounded-[1.75rem] bg-white p-6 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.75)] sm:p-8"
      aria-labelledby="titulo-formulario"
    >
      <h3
        id="titulo-formulario"
        className="text-xl font-semibold text-tinta sm:text-2xl"
      >
        Pedir uma marcação
      </h3>
      <p className="mt-2 text-[0.9rem] text-cinza-600">
        Respondemos no mesmo dia útil, por telefone ou mensagem.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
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
          <span className="font-normal text-cinza-400">(opcional)</span>
        </Label>
        <Textarea
          id="mensagem"
          name="mensagem"
          rows={3}
          placeholder="Anda a coçar-se muito desde a semana passada…"
          className="mt-2 min-h-24 rounded-xl border-0 bg-peri-50 px-4 py-3 text-base text-tinta ring-1 ring-peri-100 placeholder:text-cinza-400 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-indigo-500 md:text-[0.95rem]"
        />
      </div>

      <Button type="submit" className={cn(cta, ctaCheio, "mt-7 w-full")}>
        Pedir marcação
      </Button>

      <p className="mt-4 text-center text-[0.78rem] leading-relaxed text-cinza-400">
        Este formulário é uma demonstração: ao submeter, nada é enviado nem
        guardado.
      </p>
    </form>
  );
}
