import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

import { clinica } from "@/lib/site";
import { getSiteUrl } from "@/lib/url";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const titulo = `${clinica.nomeCompleto} · ${clinica.localidade}`;
const descricao =
  "Consultas, vacinação, cirurgia, urgências 24h e banhos, numa clínica de bairro que trata o seu animal como família. Página de demonstração de uma clínica fictícia.";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: titulo,
    template: `%s · ${clinica.nome}`,
  },
  description: descricao,
  applicationName: clinica.nomeCompleto,
  authors: [{ name: "Miguel Lopes" }],
  creator: "Miguel Lopes",
  keywords: [
    "veterinário",
    "clínica veterinária",
    "urgências veterinárias",
    "vacinação de cães e gatos",
    "banhos e tosquia",
    clinica.localidade,
  ],
  // É uma demonstração de portefólio: não deve ser indexada por motores de busca.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: clinica.nomeCompleto,
    title: "O seu melhor amigo em boas mãos",
    description:
      "Clínica de bairro em Alverca do Ribatejo: consultas sem pressas, urgências 24h e uma equipa que conhece o seu animal pelo nome. (Demonstração — clínica fictícia.)",
  },
  twitter: {
    card: "summary_large_image",
    title: "O seu melhor amigo em boas mãos · Boas Patas",
    description:
      "Demonstração de landing page para uma clínica veterinária fictícia, por Miguel Lopes.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f6e63",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-PT"
      className={`${fraunces.variable} ${jakarta.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background">{children}</body>
    </html>
  );
}
