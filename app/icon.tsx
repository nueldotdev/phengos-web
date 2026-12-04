import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

/**
 * Branded navy & gold monogram favicon rendered cleanly at 32x32.
 */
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
          backgroundColor: "#0B1F3A",
          borderRadius: "9999px",
          border: "2px solid #D4AF5A",
          color: "#D4AF5A",
          fontSize: 18,
          fontWeight: 700,
          fontFamily: "Georgia, serif",
        }}
      >
        P
      </div>
    ),
    {
      ...size,
    },
  );
}

