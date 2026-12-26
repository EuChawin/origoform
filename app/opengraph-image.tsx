import { ImageResponse } from "next/og";

export const alt = "Origoform — Web & Product Engineering Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0F17",
          padding: "72px 84px",
          color: "#F1F5F9",
          borderLeft: "10px solid #1D4ED8",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
              <path d="M8 8 H42 V18 H18 V42 H8 Z" fill="#F8FAFC" />
              <path d="M56 56 H22 V46 H46 V22 H56 Z" fill="#F8FAFC" />
              <rect x="26" y="26" width="12" height="12" fill="#3B82F6" />
            </svg>
            <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "0.14em" }}>
              ORIGOFORM
            </div>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#94A3B8",
            }}
          >
            WEB &amp; PRODUCT STUDIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              fontWeight: 700,
              color: "#F8FAFC",
            }}
          >
            Custom websites &amp; product launches, engineered cleanly.
          </div>
          <div style={{ fontSize: 25, color: "#CBD5E1", lineHeight: 1.4 }}>
            Fixed scope · 1–3 week delivery · 100% code ownership
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #242E42",
            paddingTop: 24,
            fontSize: 18,
            color: "#94A3B8",
          }}
        >
          <div>Bangkok, Thailand · Working Worldwide</div>
          <div style={{ color: "#60A5FA", fontWeight: 600 }}>origoform.vercel.app</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
