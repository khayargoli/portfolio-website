import { ImageResponse } from "next/server";

export const runtime = "edge";

export const alt = "Biswas Khayargoli, software engineer for web, mobile, and AI products";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#111827",
          color: "#f9fafb",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: "0.18em",
            color: "#f3c7c9",
          }}
        >
          BISWAS KHAYARGOLI
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: 920,
          }}
        >
          Web apps, mobile apps, and AI features that hold up in production.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#d1d5db",
          }}
        >
          Next.js · React Native · TypeScript · RAG
        </div>
      </div>
    ),
    { ...size }
  );
}
