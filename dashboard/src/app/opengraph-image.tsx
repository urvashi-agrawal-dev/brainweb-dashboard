import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "BrainWeb — Know what you consume. Not just how long you scroll.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read once at module scope so the image can be generated at build time.
const logoSrc = `data:image/png;base64,${readFileSync(join(process.cwd(), "public", "brainweb-logo.png")).toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(ellipse 70% 80% at 50% 0%, #133024 0%, #0b0d10 65%)",
          color: "#edf2f2",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={logoSrc} width={64} height={64} alt="" style={{ borderRadius: 14 }} />
          <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>BrainWeb</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>Know what you consume.</span>
          <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05, color: "#85919a" }}>
            Not just how long you scroll.
          </span>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 26, color: "#63d6a6" }}>
          <span>X &amp; LinkedIn tracker</span>
          <span style={{ color: "#3a454e" }}>·</span>
          <span>Free Chrome extension</span>
          <span style={{ color: "#3a454e" }}>·</span>
          <span>Data stays in your browser</span>
        </div>
      </div>
    ),
    size,
  );
}
