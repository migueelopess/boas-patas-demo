"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { cta, ctaPapel, ctaTinta } from "@/lib/estilos";
import { type AcaoDemo, useAvisoDemo } from "@/components/demo/demo-provider";

/**
 * Botão que *parece* um CTA a sério mas, ao ser clicado, explica que isto é
 * uma demonstração. Nunca liga, nunca envia nada.
 */
export function BotaoDemo({
  acao,
  children,
  className,
  variant = "default",
  tom = "tinta",
  ...props
}: React.ComponentProps<typeof Button> & {
  acao: AcaoDemo;
  /** "papel" para botões assentes em fundo escuro. */
  tom?: "tinta" | "papel";
}) {
  const avisar = useAvisoDemo();

  return (
    <Button
      type="button"
      variant={variant}
      onClick={() => avisar(acao)}
      className={cn(cta, tom === "papel" ? ctaPapel : ctaTinta, className)}
      {...props}
    >
      {children}
    </Button>
  );
}
