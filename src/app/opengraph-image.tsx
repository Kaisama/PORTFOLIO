import { ImageResponse } from "next/og";

// Link-preview card shown when the portfolio URL is shared (LinkedIn, WhatsApp, Slack, email).
export const alt = "Akshat Bisht — Full-Stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PILLS = ["React / Next.js", "Node.js", "Shopify", "WordPress", "Fabric.js", "OpenAI"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 80px",
          background: "radial-gradient(circle at 85% 15%, #312e81 0%, #030712 55%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 40 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              background: "linear-gradient(45deg, #06b6d4, #6366f1, #9333ea)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 900,
            }}
          >
            AB
          </div>
          <div
            style={{
              marginLeft: 24,
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(52,211,153,0.5)",
              color: "#34d399",
              fontSize: 22,
            }}
          >
            Open to New Opportunities
          </div>
        </div>
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>Akshat Bisht</div>
        <div
          style={{
            fontSize: 40,
            marginTop: 12,
            background: "linear-gradient(90deg, #22d3ee, #818cf8, #c084fc)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Full-Stack Software Engineer
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: 44 }}>
          {PILLS.map((p) => (
            <div
              key={p}
              style={{
                marginRight: 14,
                marginBottom: 14,
                padding: "10px 20px",
                borderRadius: 12,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#d1d5db",
                fontSize: 24,
              }}
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
