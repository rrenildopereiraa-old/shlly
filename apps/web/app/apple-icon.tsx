import { ImageResponse } from "next/og";
import { LOGO_PATH } from "@/components/logo.tsx";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// The home-screen icon: the mark in white on black. iOS rounds the corners.
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        backgroundColor: "#09090b",
      }}
    >
      <svg width={96} height={96} viewBox="0 0 48 48" fill="#fafafa">
        <path d={LOGO_PATH} />
      </svg>
    </div>,
    size,
  );
}
