import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.legalName} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(#c9dfe6, #f3f0e8 60%)",
        color: "#15201c",
      }}
    >
      <div style={{ display: "flex", fontSize: 34, letterSpacing: 10 }}>{siteConfig.name}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 92, lineHeight: 1 }}>We build software</div>
        <div style={{ fontSize: 92, lineHeight: 1.1, color: "#2f6b57" }}>that keeps working.</div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#6d746e" }}>{`${siteConfig.tagline} · Working worldwide`}</div>
    </div>,
    size,
  );
}
