import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundImage: "linear-gradient(135deg, #3b82f6, #7c6df2, #a855f7)",
          color: "#fff",
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        FF
      </div>
    ),
    { ...size }
  );
}
