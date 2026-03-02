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
          background: "#07070F",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          position: "relative",
          fontFamily: "system-ui, sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Aurora glow — top right */}
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -160,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
            filter: "blur(60px)",
            display: "flex",
          }}
        />
        {/* Aurora glow — bottom left */}
        <div
          style={{
            position: "absolute",
            bottom: -120,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)",
            filter: "blur(50px)",
            display: "flex",
          }}
        />

        {/* Top — wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: "#7C3AED",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                color: "#EAE8FF",
                fontSize: 26,
                fontWeight: 700,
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
                color: "#EAE8FF",
                letterSpacing: "-0.5px",
              }}
            >
              Adfi
            </span>
            <span
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: "#7C3AED",
                letterSpacing: "-0.5px",
              }}
            >
              cia
            </span>
          </div>
        </div>

        {/* Centre — headline block */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ width: 56, height: 2, background: "#7C3AED", display: "flex" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <span
              style={{
                fontSize: 76,
                fontWeight: 700,
                color: "#EAE8FF",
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
                color: "#7C3AED",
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
              color: "rgba(234,232,255,0.50)",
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
          <div style={{ width: 32, height: 1, background: "#7C3AED", display: "flex" }} />
          <span
            style={{
              fontSize: 15,
              color: "rgba(124,58,237,0.65)",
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
