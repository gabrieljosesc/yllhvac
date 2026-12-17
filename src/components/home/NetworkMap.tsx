import Link from "next/link";
import { locations } from "@/data/locations";

/**
 * Schematic map of the network: real lat/lng projected onto a simple plane,
 * with a soft line for the Lake Ontario shore. Not a navigation map.
 */
const W = 640;
const H = 400;
const PAD = 44;
const minLng = -79.6;
const maxLng = -78.8;
const minLat = 43.56;
const maxLat = 44.08;

const px = (lng: number) => PAD + ((lng - minLng) / (maxLng - minLng)) * (W - PAD * 2);
const py = (lat: number) => PAD + ((maxLat - lat) / (maxLat - minLat)) * (H - PAD * 2);

// Approximate Lake Ontario shoreline, west to east.
const shore = [
  [-79.6, 43.555],
  [-79.5, 43.585],
  [-79.42, 43.615],
  [-79.37, 43.632],
  [-79.3, 43.665],
  [-79.2, 43.71],
  [-79.1, 43.79],
  [-78.95, 43.84],
  [-78.8, 43.87],
] as const;

export function NetworkMap() {
  const shorePath = shore.map(([lng, lat], i) => `${i === 0 ? "M" : "L"}${px(lng).toFixed(1)} ${py(lat).toFixed(1)}`).join(" ");
  const lakePath = `${shorePath} L${W} ${H} L0 ${H} Z`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="img"
      aria-label="Map of ten YLL locations across the Greater Toronto Area"
    >
      <defs>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="rgb(247 244 238 / 0.07)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={W} height={H} rx="14" fill="rgb(247 244 238 / 0.03)" stroke="rgb(247 244 238 / 0.12)" />
      <rect width={W} height={H} rx="14" fill="url(#grid)" />
      <path d={lakePath} fill="rgb(106 148 184 / 0.14)" />
      <path d={shorePath} fill="none" stroke="rgb(106 148 184 / 0.6)" strokeWidth="1.5" strokeLinejoin="round" />
      <text x={W - 24} y={H - 18} textAnchor="end" fontSize="11" fill="rgb(247 244 238 / 0.45)" letterSpacing="0.14em">
        LAKE ONTARIO
      </text>

      {locations.map((l) => {
        const x = px(l.lng);
        const y = py(l.lat);
        // Push labels away from the shore / neighbours where they would collide.
        const labelLeft = ["etobicoke", "vaughan", "north-york"].includes(l.slug);
        const labelDown = ["toronto", "east-york"].includes(l.slug);
        return (
          <Link key={l.slug} href={`/locations/${l.slug}`} className="group outline-none">
            <circle cx={x} cy={y} r="14" fill="rgb(185 130 61 / 0)" className="transition-[fill] duration-300 group-hover:[fill:rgb(185_130_61/0.22)] group-focus-visible:[fill:rgb(185_130_61/0.22)]" />
            <circle cx={x} cy={y} r="5" fill="#1b6fe3" />
            <circle cx={x} cy={y} r="5" fill="none" stroke="#f6f6f3" strokeWidth="1.5" />
            <text
              x={labelLeft ? x - 11 : x + 11}
              y={labelDown ? y + 17 : y + 4}
              textAnchor={labelLeft ? "end" : "start"}
              fontSize="12"
              fill="rgb(247 244 238 / 0.85)"
              className="transition-[fill] group-hover:[fill:#ead7bb]"
            >
              {l.city}
            </text>
          </Link>
        );
      })}
    </svg>
  );
}
