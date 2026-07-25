import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { clinica } from "@/lib/site";

export const alt =
  "Boas Patas — clínica veterinária fictícia em Alverca do Ribatejo. Página de demonstração.";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPEL = "#f2ebdd";
const PAPEL_CLARO = "#fbf7ee";
const TINTA = "#16231c";
const GARRAFA = "#1f4232";
const OCRE = "#c08a22";
const TERRACOTA = "#a8442a";

export default async function Image() {
  const fontes = join(process.cwd(), "src", "assets", "fonts");
  const [bodoni, bodoniItalico, archivo, archivoBold] = await Promise.all([
    readFile(join(fontes, "BodoniModa-SemiBold.ttf")),
    readFile(join(fontes, "BodoniModa-Italic.ttf")),
    readFile(join(fontes, "Archivo-Medium.ttf")),
    readFile(join(fontes, "Archivo-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: PAPEL,
          fontFamily: "Archivo",
          color: TINTA,
        }}
      >
        {/* Filete de topo, como a cercadura de um rótulo. */}
        <div style={{ display: "flex", height: 14, background: GARRAFA }} />

        <div
          style={{
            display: "flex",
            flex: 1,
            padding: "54px 64px 0 64px",
            gap: 48,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            {/* Rótulo em versaletes */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ display: "flex", width: 46, height: 2, background: TERRACOTA }} />
              <div
                style={{
                  display: "flex",
                  fontSize: 20,
                  letterSpacing: 5,
                  color: TERRACOTA,
                  fontFamily: "ArchivoBold",
                }}
              >
                CLÍNICA VETERINÁRIA DE BAIRRO
              </div>
            </div>

            <div
              style={{
                display: "flex",
                fontFamily: "Bodoni",
                fontSize: 82,
                lineHeight: 1.0,
                marginTop: 34,
              }}
            >
              O seu melhor amigo
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "BodoniItalico",
                fontSize: 82,
                lineHeight: 1.0,
                color: GARRAFA,
                marginTop: 6,
              }}
            >
              em boas mãos.
            </div>

            <div
              style={{
                display: "flex",
                height: 1,
                background: "#d6c9ae",
                marginTop: 34,
              }}
            />

            <div
              style={{
                display: "flex",
                fontSize: 24,
                color: "#4a5a50",
                marginTop: 22,
              }}
            >
              Consultas · Vacinação · Cirurgia · Urgências 24h · Banhos —{" "}
              {clinica.localidade}
            </div>
          </div>

          {/* Carimbo de urgências */}
          <div
            style={{
              display: "flex",
              width: 190,
              height: 190,
              borderRadius: 190,
              border: `4px solid ${TERRACOTA}`,
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              color: TERRACOTA,
              transform: "rotate(-12deg)",
              marginTop: 42,
            }}
          >
            <div style={{ display: "flex", fontFamily: "Bodoni", fontSize: 56 }}>
              24h
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 17,
                letterSpacing: 4,
                fontFamily: "ArchivoBold",
                marginTop: 6,
              }}
            >
              URGÊNCIAS
            </div>
          </div>
        </div>

        {/* Faixa de honestidade: quem partilha o link vê logo que é uma demo. */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            background: TINTA,
            padding: "24px 64px",
            fontSize: 24,
            color: PAPEL_CLARO,
            fontFamily: "ArchivoBold",
          }}
        >
          <div
            style={{
              display: "flex",
              border: `2px solid ${OCRE}`,
              color: OCRE,
              padding: "5px 14px",
              fontSize: 19,
              letterSpacing: 4,
            }}
          >
            DEMONSTRAÇÃO
          </div>
          <div style={{ display: "flex", fontFamily: "Archivo" }}>
            Clínica fictícia criada por Miguel Lopes
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bodoni", data: bodoni, style: "normal", weight: 600 },
        { name: "BodoniItalico", data: bodoniItalico, style: "normal", weight: 500 },
        { name: "Archivo", data: archivo, style: "normal", weight: 500 },
        { name: "ArchivoBold", data: archivoBold, style: "normal", weight: 700 },
      ],
    }
  );
}
