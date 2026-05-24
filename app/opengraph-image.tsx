import { ImageResponse } from "next/og";
import { RESTAURANT } from "@/data/restaurant";

export const alt = `${RESTAURANT.name} Restaurant`;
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1C1C1E 0%, #2C1810 50%, #E8611A 100%)",
          color: "white",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, marginBottom: 16 }}>{RESTAURANT.name}</div>
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#D4AF37" }}>
          {RESTAURANT.tagline}
        </div>
        <div style={{ fontSize: 22, marginTop: 32, opacity: 0.85 }}>
          Italian-Mediterranean Fine Dining
        </div>
      </div>
    ),
    { ...size }
  );
}
