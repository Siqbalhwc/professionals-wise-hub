import { ImageResponse } from "next/og";

export const alt = "Professionals Wise Hub: assignment guidance and online tutoring";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0C2B34", color: "#fff" }}>
        <div style={{ fontSize: 34, color: "#F2B544" }}>Professionals Wise Hub</div>
        <div style={{ fontSize: 68, marginTop: 24, lineHeight: 1.15 }}>Assignment guidance and online tutoring</div>
        <div style={{ fontSize: 34, marginTop: 32, color: "#B7CBCD" }}>Canada · USA · Europe</div>
      </div>
    ),
    size,
  );
}
