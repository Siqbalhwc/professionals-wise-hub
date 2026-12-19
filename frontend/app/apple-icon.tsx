import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icon used when the site is added to a phone home screen. Same mark as the logo. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0C2B34" }}>
        <svg width="132" height="132" viewBox="0 0 120 120">
          <rect x="37" y="48" width="12" height="12" rx="2" fill="#F2B544" />
          <rect x="54" y="39" width="12" height="21" rx="2" fill="#F2B544" />
          <rect x="71" y="28" width="12" height="32" rx="2" fill="#F2B544" />
          <path d="M58 94 C49 88 37 86 27 89 L27 66 C37 63 49 65 58 71 Z" fill="#FFFFFF" />
          <path d="M62 94 C71 88 83 86 93 89 L93 66 C83 63 71 65 62 71 Z" fill="#FFFFFF" />
        </svg>
      </div>
    ),
    size,
  );
}
