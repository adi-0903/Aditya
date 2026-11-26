import { ImageResponse } from "next/og";

export const alt = "Aditya Singhal — AI Engineer & Full-Stack Developer";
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
          backgroundColor: "#09090b",
          color: "#f4f3ef",
          padding: "64px 72px",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(255, 92, 40, 0.22), transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#a1a1aa",
          }}
        >
          <span style={{ color: "#ff5c28", fontWeight: 700 }}>
            ADITYA SINGHAL
          </span>
          <span>Ludhiana, India · Remote &amp; Relocation</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            I build AI products that ship.
          </div>
          <div style={{ fontSize: 30, color: "#a1a1aa" }}>
            AI Engineer · Full-Stack Developer · Frontend (React / Next.js)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 20,
            color: "#f4f3ef",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
          }}
        >
          <span>YOLOv8 / FaceNet / Gemini Vision</span>
          <span>·</span>
          <span>Django REST / Celery / Redis</span>
          <span>·</span>
          <span>React / Next.js / React Native</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
