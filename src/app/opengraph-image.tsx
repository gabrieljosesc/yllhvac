import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { logoMarkSvg } from "@/lib/logo-mark";
import { getNetworkStats } from "@/lib/ratings";
import { site } from "@/data/site";

export const alt = `${site.name}: HVAC across the Greater Toronto Area`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Static inputs read once at module scope; the image is generated at build time.
const root = process.cwd();
const [photo, fraunces, exo] = await Promise.all([
  readFile(join(root, "public/images/locations/oshawa/11.jpg")),
  readFile(join(root, "src/assets/fonts/Fraunces-Medium.ttf")),
  readFile(join(root, "src/assets/fonts/Exo2-ExtraBoldItalic.ttf")),
]);
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
const markSrc = `data:image/svg+xml;utf8,${encodeURIComponent(logoMarkSvg('width="128" height="100"'))}`;

export default async function Image() {
  const networkStats = await getNetworkStats();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0e1a2b", fontFamily: "Fraunces" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photoSrc} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.55 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(14,26,43,0.15) 0%, rgba(14,26,43,0.75) 55%, rgba(14,26,43,0.97) 100%)" }} />
        <div style={{ position: "absolute", left: 72, top: 64, display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} alt="" width={96} height={75} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Exo 2", fontSize: 44, fontStyle: "italic", fontWeight: 800, lineHeight: 1 }}>
              <span style={{ color: "#e8ecf2" }}>YLL</span>
              <span style={{ color: "#4da3ff", marginLeft: 12 }}>HVAC</span>
            </div>
            <div style={{ marginTop: 8, fontFamily: "Exo 2", fontSize: 15, letterSpacing: 4, color: "rgba(246,246,243,0.7)" }}>
              HEATING · COOLING · VENTILATION
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 64, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: -1.5, color: "#f6f6f3", maxWidth: 900 }}>
            Ten local teams. One standard of work.
          </div>
          <div style={{ marginTop: 22, display: "flex", gap: 36, fontFamily: "Exo 2", fontSize: 20, color: "#bfd8fb" }}>
            <span>{networkStats.reviews} GOOGLE REVIEWS</span>
            <span>{networkStats.averageRating.toFixed(2)} AVERAGE</span>
            <span>OPEN 24 HOURS</span>
            <span>{site.phone}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 500, style: "normal" },
        { name: "Exo 2", data: exo, weight: 800, style: "italic" },
      ],
    },
  );
}
