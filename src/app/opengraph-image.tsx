import { ImageResponse } from "next/og";
import { profile } from "@/data/content";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview image, generated at build time from content.ts. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#FAFAF9",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 96,
            height: 96,
            borderRadius: 22,
            background: "#4F46E5",
            color: "#fff",
            fontSize: 40,
            fontWeight: 700,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 48,
          }}
        >
          {profile.initials}
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, color: "#18181B", letterSpacing: -3 }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: "#4F46E5", marginTop: 12 }}>{profile.headline}</div>
        <div style={{ fontSize: 30, color: "#52525B", marginTop: 28 }}>{profile.valueStatement}</div>
        <div style={{ display: "flex", width: 160, height: 8, borderRadius: 4, background: "#F59E0B", marginTop: 48 }} />
      </div>
    ),
    size
  );
}
