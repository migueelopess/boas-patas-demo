import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { clinica } from "@/lib/site";

export const alt =
  "Boas Patas — clínica veterinária fictícia em Alverca do Ribatejo. Página de demonstração.";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INDIGO_900 = "#1e1b4b";
const PERI_200 = "#c7c9ff";
const PERI_300 = "#a5a8ff";
const AMBAR = "#ffb020";

export default async function Image() {
  const fontes = join(process.cwd(), "src", "assets", "fonts");
  const [sora, inter, interBold] = await Promise.all([
    readFile(join(fontes, "Sora-SemiBold.ttf")),
    readFile(join(fontes, "Inter-Medium.ttf")),
    readFile(join(fontes, "Inter-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          /*
            Gradiente linear em diagonal: o satori não desfoca formas nem
            interpola bem gradientes radiais, e um círculo com opacidade sairia
            com o bordo duro.
          */
          background: `linear-gradient(118deg, #17153f 0%, ${INDIGO_900} 38%, #312ba8 78%, #4f4ce0 100%)`,
          fontFamily: "Inter",
          position: "relative",
        }}
      >

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "70px 76px 0 76px",
          }}
        >
          {/* Assinatura da marca */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 18,
                background: "#5b58e8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="34" height="34" viewBox="0 0 64 64">
                <g fill="#ffffff">
                  <ellipse cx="17.5" cy="26" rx="5.4" ry="7.2" />
                  <ellipse cx="27.5" cy="19.5" rx="5.6" ry="7.6" />
                  <ellipse cx="38.5" cy="19.5" rx="5.6" ry="7.6" />
                  <ellipse cx="48.5" cy="26" rx="5.4" ry="7.2" />
                  <path d="M33 33c7.6 0 13.8 5.2 13.8 11.6 0 4.9-3.7 8.4-8.6 8.4-2.3 0-3.7-.8-5.2-.8s-2.9.8-5.2.8c-4.9 0-8.6-3.5-8.6-8.4C19.2 38.2 25.4 33 33 33z" />
                </g>
              </svg>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 27,
                  color: "#ffffff",
                  fontFamily: "Sora",
                }}
              >
                Boas Patas
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: 16,
                  letterSpacing: 3,
                  color: PERI_300,
                  marginTop: 5,
                }}
              >
                CLÍNICA VETERINÁRIA
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "Sora",
              fontSize: 74,
              lineHeight: 1.06,
              color: "#ffffff",
              marginTop: 52,
              maxWidth: 880,
              letterSpacing: -2.5,
            }}
          >
            O seu melhor amigo em boas mãos.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 27,
              color: PERI_200,
              opacity: 0.85,
              marginTop: 28,
            }}
          >
            Consultas · Vacinação · Cirurgia · Urgências 24h · Banhos —{" "}
            {clinica.localidade}
          </div>
        </div>

        {/* Faixa de honestidade: quem partilha o link vê logo que é uma demo. */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            background: "#17153f",
            padding: "26px 76px",
            fontSize: 25,
            color: "#ffffff",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "rgba(255,176,32,0.16)",
              color: AMBAR,
              borderRadius: 999,
              padding: "7px 18px",
              fontSize: 20,
              letterSpacing: 3,
              fontFamily: "InterBold",
            }}
          >
            DEMONSTRAÇÃO
          </div>
          <div style={{ display: "flex", color: PERI_200 }}>
            Clínica fictícia criada por Miguel Lopes
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Sora", data: sora, style: "normal", weight: 600 },
        { name: "Inter", data: inter, style: "normal", weight: 500 },
        { name: "InterBold", data: interBold, style: "normal", weight: 700 },
      ],
    }
  );
}
