import type { MetadataRoute } from "next";

/**
 * Esta é uma demonstração de portefólio de uma clínica fictícia — não deve
 * aparecer nos resultados de pesquisa. O `noindex` das metatags trata do caso
 * geral; isto impede o rastreio à partida.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
  };
}
