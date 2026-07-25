"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { cta, ctaCheio, ctaVazado, ctaVazadoEscuro } from "@/lib/estilos";
import { type AcaoDemo, useAvisoDemo } from "@/components/demo/demo-provider";

const tons = {
  cheio: ctaCheio,
  vazado: ctaVazado,
  "vazado-escuro": ctaVazadoEscuro,
  nenhum: "",
} as const;

/**
 * Botão que *parece* um CTA a sério mas, ao ser clicado, explica que isto é
 * uma demonstração. Nunca liga, nunca envia nada.
 */
export function BotaoDemo({
  acao,
  children,
  className,
  tom = "cheio",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "variant"> & {
  acao: AcaoDemo;
  tom?: keyof typeof tons;
}) {
  const avisar = useAvisoDemo();

  return (
    <Button
      type="button"
      variant="ghost"
      onClick={() => avisar(acao)}
      className={cn(cta, tons[tom], className)}
      {...props}
    >
      {children}
    </Button>
  );
}
