import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 100,
        width: "100%",
        height: "100%",
        color: "#18181b",
        background: "#fafafa",
        fontSize: 108,
      }}
    >
      Hey, I’m Faisal.
      <div style={{ fontSize: 42, color: "#2563eb" }}>
        Software engineering · Bengaluru, India
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
