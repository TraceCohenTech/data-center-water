import { ImageResponse } from "next/og";

export const runtime = "edge";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };
export const alt =
  "U.S. data centers consume 17.4 billion gallons of water a year — crop irrigation uses 43,070 billion. The real numbers, sourced.";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#05070d",
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          padding: "64px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#e2e8f0",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#64748b",
          }}
        >
          <span>Value Add VC · Data Center Water</span>
          <span style={{ color: "#22d3ee", fontWeight: 700 }}>2026</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 92,
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          <span>Your leaky faucet wastes</span>
          <span style={{ display: "flex" }}>
            <span style={{ color: "#22d3ee", marginRight: 24 }}>3.9×</span>
            <span>more water than</span>
          </span>
          <span>every U.S. data center.</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ height: 1, background: "#1e3a4f", marginBottom: 24, display: "flex" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#94a3b8" }}>
            <span>LBNL · USGS · EPA · GCSAA</span>
            <span style={{ fontWeight: 700, color: "#e2e8f0" }}>valueaddvc.com/data-center-water</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
