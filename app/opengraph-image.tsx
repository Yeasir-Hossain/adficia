import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Adficia — Influencer Marketing Agency";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#0F1F3D",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          position: "relative",
          fontFamily: "Georgia, serif",
          overflow: "hidden",
        }}
      >
        {/* Decorative ring — top right */}
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -140,
            width: 520,
            height: 520,
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.15)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 340,
            height: 340,
            borderRadius: "50%",
            border: "1px solid rgba(201,168,76,0.08)",
            display: "flex",
          }}
        />

        {/* Top — wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: "#C9A84C",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                color: "#0F1F3D",
                fontSize: 26,
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              A
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
            <span
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: "#FAF7F2",
                letterSpacing: "-0.5px",
              }}
            >
              Adfi
            </span>
            <span
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: "#C9A84C",
                fontStyle: "italic",
                letterSpacing: "-0.5px",
              }}
            >
              cia
            </span>
          </div>
        </div>

        {/* Centre — headline block */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ width: 56, height: 2, background: "#C9A84C", display: "flex" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <span
              style={{
                fontSize: 76,
                fontWeight: 700,
                color: "#FAF7F2",
                lineHeight: 1.05,
                letterSpacing: "-2.5px",
              }}
            >
              The Art of
            </span>
            <span
              style={{
                fontSize: 76,
                fontWeight: 700,
                color: "#C9A84C",
                fontStyle: "italic",
                lineHeight: 1.05,
                letterSpacing: "-2.5px",
              }}
            >
              Strategic Influence.
            </span>
          </div>

          <span
            style={{
              fontSize: 24,
              color: "rgba(250,247,242,0.50)",
              fontFamily: "system-ui, sans-serif",
              fontWeight: 400,
              lineHeight: 1.5,
              maxWidth: 640,
            }}
          >
            Premium influencer marketing for brands that demand more.
          </span>
        </div>

        {/* Bottom — URL */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 32, height: 1, background: "#C9A84C", display: "flex" }} />
          <span
            style={{
              fontSize: 15,
              color: "rgba(201,168,76,0.65)",
              fontFamily: "system-ui, sans-serif",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            adficia.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
