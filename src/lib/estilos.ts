/**
 * Classes partilhadas entre componentes de servidor e de cliente.
 *
 * Vivem aqui de propósito: constantes exportadas de um módulo `"use client"`
 * viram referências de cliente quando um Server Component as importa, e o que
 * chega ao `className` deixa de ser a string original.
 */

/** Forma do CTA da casa — sem cores, para não competir com quem o usa. */
export const cta =
  "h-12 rounded-[3px] border-2 px-6 font-sans text-[0.8rem] font-bold uppercase tracking-[0.14em] transition-[transform,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none md:h-13 md:px-7 md:text-[0.85rem]";

/** Contorno e sombra dura a tinta, para fundos de papel. */
export const ctaTinta =
  "border-tinta shadow-[3px_3px_0_0_var(--color-tinta)] hover:shadow-[1px_1px_0_0_var(--color-tinta)]";

/** Contorno e sombra a ocre, para fundos escuros. */
export const ctaPapel =
  "border-ocre-claro text-papel-claro shadow-[3px_3px_0_0_var(--color-ocre-claro)] hover:shadow-[1px_1px_0_0_var(--color-ocre-claro)]";
