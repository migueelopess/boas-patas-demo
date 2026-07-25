import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { clinica } from "@/lib/site";

export const alt =
  "Boas Patas — clínica veterinária fictícia em Alverca do Ribatejo. Página de demonstração.";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEAL_900 = "#0a2f2b";
const TEAL_600 = "#0f6e63";
const TEAL_200 = "#aed9d1";
const CORAL_400 = "#f2825f";
const CREAM = "#fdfaf5";

export default async function Image() {
  const fontes = join(process.cwd(), "src", "assets", "fonts");
  const [fraunces, jakarta, jakartaBold] = await Promise.all([
    readFile(join(fontes, "Fraunces-Bold.ttf")),
    readFile(join(fontes, "PlusJakartaSans-Medium.ttf")),
    readFile(join(fontes, "PlusJakartaSans-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: `linear-gradient(135deg, ${TEAL_900} 0%, ${TEAL_600} 100%)`,
          fontFamily: "Jakarta",
          position: "relative",
        }}
      >
        {/* Manchas decorativas */}
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -140,
            width: 560,
            height: 560,
            borderRadius: 560,
            background: CORAL_400,
            opacity: 0.22,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -220,
            left: -120,
            width: 460,
            height: 460,
            borderRadius: 460,
            background: TEAL_200,
            opacity: 0.14,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            padding: "72px 76px 0 76px",
          }}
        >
          {/* Assinatura da marca */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                background: CREAM,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="40" height="40" viewBox="0 0 64 64">
                <g fill={TEAL_600}>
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
                fontSize: 27,
                letterSpacing: 6,
                color: TEAL_200,
                fontFamily: "JakartaBold",
              }}
            >
              BOAS PATAS
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "Fraunces",
              fontSize: 84,
              lineHeight: 1.05,
              color: CREAM,
              marginTop: 54,
              maxWidth: 900,
            }}
          >
            O seu melhor amigo em boas mãos.
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: TEAL_200,
              marginTop: 30,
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
            gap: 14,
            background: CREAM,
            padding: "26px 76px",
            fontSize: 26,
            color: "#14231f",
            fontFamily: "JakartaBold",
          }}
        >
          <div
            style={{
              display: "flex",
              background: CORAL_400,
              color: "#3d1408",
              borderRadius: 999,
              padding: "6px 18px",
              fontSize: 22,
            }}
          >
            DEMONSTRAÇÃO
          </div>
          <div style={{ display: "flex" }}>
            Clínica fictícia criada por Miguel Lopes
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, style: "normal", weight: 700 },
        { name: "Jakarta", data: jakarta, style: "normal", weight: 500 },
        { name: "JakartaBold", data: jakartaBold, style: "normal", weight: 700 },
      ],
    }
  );
}
