import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "WillBuddy: put your wishes in writing, one question at a time";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  const fontDir = join(process.cwd(), "src/lib/documents/fonts");
  const [regular, bold] = await Promise.all([
    readFile(join(fontDir, "LibreBaskerville-Regular.ttf")),
    readFile(join(fontDir, "LibreBaskerville-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#24382B",
          fontFamily: "Libre Baskerville",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 640,
            padding: "64px 0 60px 64px",
            color: "#FFFFFF",
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 700 }}>WillBuddy</div>
          <div style={{ fontSize: 60, lineHeight: 1.2, letterSpacing: -1 }}>
            Put your wishes in writing, one question at a time.
          </div>
          <div style={{ fontSize: 25, lineHeight: 1.5, color: "#C9D2C8" }}>
            Texas drafts for your attorney to review.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "absolute",
            left: 760,
            top: 84,
            width: 520,
            height: 640,
            padding: "56px 100px 0 48px",
            background: "#FFFFFF",
            color: "#2D2A26",
          }}
        >
          <div style={{ fontSize: 25, fontWeight: 700 }}>Guardianship Designation</div>
          <div style={{ marginTop: 34, fontSize: 25, lineHeight: 1.8 }}>
            We designate
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 6,
              paddingBottom: 6,
              borderBottom: "3px solid #274C86",
              color: "#274C86",
              fontSize: 31,
            }}
          >
            your first choice
          </div>
          <div style={{ marginTop: 18, fontSize: 25, lineHeight: 1.8 }}>
            as the primary guardian of our minor children.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Libre Baskerville", data: regular, weight: 400 },
        { name: "Libre Baskerville", data: bold, weight: 700 },
      ],
    }
  );
}
