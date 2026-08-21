import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#17191c", color: "#f7f5f0", borderRadius: "50%", fontSize: 24, fontFamily: "serif" }}>MS</div>, size);
}
