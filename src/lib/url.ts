/**
 * URL base do site, usada para as metatags Open Graph (que exigem URLs
 * absolutos). Em produção define-se `NEXT_PUBLIC_SITE_URL`; no Vercel, se
 * ela faltar, usamos o domínio de produção do próprio projeto.
 */
export function getSiteUrl(): URL {
  const explicito = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicito) return new URL(explicito);

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);

  return new URL("http://localhost:3000");
}
