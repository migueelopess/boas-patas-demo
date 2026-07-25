/**
 * Classes partilhadas entre componentes de servidor e de cliente.
 *
 * Vivem aqui de propósito: constantes exportadas de um módulo `"use client"`
 * viram referências de cliente quando um Server Component as importa, e o que
 * chega ao `className` deixa de ser a string original.
 */

/** Forma do CTA — sem cores, para não competir com quem o usa. */
export const cta =
  "h-12 rounded-2xl px-6 text-[0.9rem] font-semibold tracking-[-0.01em] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 active:translate-y-0 md:h-13 md:px-7";

/*
  Os `hover:text-*` são precisos: a variante `ghost` do shadcn traz
  `hover:text-foreground`, que de outra forma escureceria o texto ao passar
  o rato.
*/

/** Cheio: gradiente índigo com um halo suave por baixo. */
export const ctaCheio =
  "border-0 bg-linear-to-br from-indigo-600 to-indigo-700 text-white shadow-[0_10px_30px_-10px_rgba(61,59,214,0.75)] hover:from-indigo-500 hover:to-indigo-600 hover:text-white hover:shadow-[0_16px_38px_-12px_rgba(61,59,214,0.85)]";

/** Vazado sobre branco. */
export const ctaVazado =
  "border border-linha bg-white text-indigo-900 shadow-[0_6px_20px_-10px_rgba(20,20,43,0.28)] hover:border-peri-300 hover:bg-peri-50 hover:text-indigo-900";

/** Vazado sobre fundos escuros. */
export const ctaVazadoEscuro =
  "border border-white/20 bg-white/5 text-white backdrop-blur-sm hover:border-white/35 hover:bg-white/12 hover:text-white";
