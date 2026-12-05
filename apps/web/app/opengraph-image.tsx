import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_PATH } from "@/components/logo.tsx";
import { site } from "@/lib/site.ts";

export const alt = `${site.name} · ${site.description}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori reads WOFF but not WOFF2, so the two cuts it needs are committed.
function font(file: string) {
  return readFileSync(path.join(process.cwd(), "src/assets/fonts", file));
}

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        backgroundColor: "#09090b",
        backgroundImage:
          "linear-gradient(#27272a 1px, transparent 1px), linear-gradient(90deg, #27272a 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        color: "#fafafa",
        fontFamily: "Hanken Grotesk",
      }}
    >
      <svg width={88} height={88} viewBox="0 0 48 48" fill="#fafafa">
        <path d={LOGO_PATH} />
      </svg>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontFamily: "Hanken Grotesk",
            fontWeight: 600,
            fontSize: 140,
            lineHeight: 1,
            letterSpacing: -4,
          }}
        >
          shlly
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 40, color: "#a1a1aa" }}>
          Code images from the terminal, for people and AI agents.
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Hanken Grotesk",
          data: font("hanken-grotesk-latin-400-normal.woff"),
          weight: 400,
          style: "normal",
        },
        {
          name: "Hanken Grotesk",
          data: font("hanken-grotesk-latin-600-normal.woff"),
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}
