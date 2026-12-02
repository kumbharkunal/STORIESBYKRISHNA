import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { WORDMARK } from "@/components/brand/wordmark-paths";

export const alt = "Stories By Krishna Ghodmare: wedding photography and films, Maharashtra";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// One real photograph (the hero) plus the wordmark. next/og reads WOFF, not WOFF2,
// so the line of text uses Tinos (Times-compatible, like the logo).
export default async function OpengraphImage() {
  const root = process.cwd();
  const [photo, tinos] = await Promise.all([
    readFile(join(root, "public/images/ig/hero-shruti.jpg")),
    readFile(join(root, "node_modules/@fontsource/tinos/files/tinos-latin-400-normal.woff")),
  ]);
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0B0908", color: "#F2EBE0" }}>
        <div
          style={{
            width: 690,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 56px",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Tinos", fontSize: 22, letterSpacing: 3, color: "#C9A15A" }}>
            WEDDING · PRE-WEDDING · FILMS
          </div>
          <svg width={540} height={(540 * WORDMARK.height) / WORDMARK.width} viewBox={WORDMARK.viewBox}>
            {WORDMARK.lines.map((d, i) => (
              <path key={i} d={d} fill="#F2EBE0" />
            ))}
          </svg>
          <div style={{ display: "flex", fontFamily: "Tinos", fontSize: 30, color: "#F2EBE0" }}>
            Capturing moments that last a lifetime. Maharashtra, India
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={510} height={630} alt="" style={{ objectFit: "cover", width: 510, height: 630 }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Tinos", data: tinos, style: "normal", weight: 400 }] },
  );
}
