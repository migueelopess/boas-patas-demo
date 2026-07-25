"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type AcaoDemo, useAvisoDemo } from "@/components/demo/demo-provider";

/** Classe base dos CTAs: maiores e mais redondos do que o botão de origem. */
export const cta =
  "h-12 rounded-full px-6 text-[0.95rem] font-semibold tracking-[-0.01em] shadow-sm transition-transform hover:-translate-y-0.5 md:h-13 md:px-7 md:text-base";

/**
 * Botão que *parece* um CTA a sério mas, ao ser clicado, explica que isto é
 * uma demonstração. Nunca liga, nunca envia nada.
 */
export function BotaoDemo({
  acao,
  children,
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof Button> & { acao: AcaoDemo }) {
  const avisar = useAvisoDemo();

  return (
    <Button
      type="button"
      variant={variant}
      onClick={() => avisar(acao)}
      className={cn(cta, className)}
      {...props}
    >
      {children}
    </Button>
  );
}
