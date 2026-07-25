"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Entrada suave ao entrar no ecrã.
 *
 * O estado escondido só é ativado depois de o JavaScript marcar
 * `data-reveal-ready` no <html> (ver globals.css): sem JS, ou se algo falhar,
 * o conteúdo aparece na mesma. Quem tem `prefers-reduced-motion: reduce`
 * nunca vê movimento nenhum — a regra está no CSS.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Atraso em milissegundos, para escalonar elementos de uma lista. */
  delay?: number;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = React.useRef<HTMLElement>(null);
  const [visivel, setVisivel] = React.useState(false);

  React.useEffect(() => {
    const alvo = ref.current;
    // Sem IntersectionObserver não marcamos `data-reveal-ready`: o CSS deixa
    // então tudo visível, sem animação nenhuma.
    if (!alvo || typeof IntersectionObserver === "undefined") return;

    document.documentElement.setAttribute("data-reveal-ready", "");

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    observador.observe(alvo);
    return () => observador.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal=""
      data-visible={visivel ? "true" : "false"}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
      className={cn(className)}
    >
      {children}
    </Tag>
  );
}
