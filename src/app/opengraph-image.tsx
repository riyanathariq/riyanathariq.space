import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Muhammad Riyan Athariq — Backend Engineer";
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
          background: "#0a0a0a",
          color: "#f5f5f5",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#a3a3a3",
          }}
        >
          riyanathariq.space
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 650 }}>
            Muhammad Riyan Athariq
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#7dd3fc" }}>
            Backend Engineer
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a3a3a3" }}>
            Also known as Riyan · riyanathariq · riyanathrq
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#737373" }}>
          Go · Microservices · gRPC · Cloud
        </div>
      </div>
    ),
    { ...size },
  );
}
