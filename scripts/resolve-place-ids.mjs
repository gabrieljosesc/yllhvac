// One-off: look up the Places API id for every location that has none yet.
// Usage: GOOGLE_MAPS_API_KEY=... node scripts/resolve-place-ids.mjs
// Paste the printed `placeId` lines into src/data/locations.ts.
import { readFileSync } from "node:fs";

const key = process.env.GOOGLE_MAPS_API_KEY ?? readEnvLocal();
if (!key) {
  console.error("Set GOOGLE_MAPS_API_KEY (or put it in .env.local).");
  process.exit(1);
}

const src = readFileSync(new URL("../src/data/locations.ts", import.meta.url), "utf8");
const blocks = src.split(/\n  \{\n/).slice(1);
for (const b of blocks) {
  const get = (k) => b.match(new RegExp(`\\n\\s+${k}: "([^"]*)"`))?.[1];
  const num = (k) => Number(b.match(new RegExp(`\\n\\s+${k}: (-?[\\d.]+)`))?.[1]);
  const slug = get("slug");
  if (!slug) continue;
  if (get("placeId")) {
    console.log(`${slug}: already pinned (${get("placeId")})`);
    continue;
  }
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount",
    },
    body: JSON.stringify({
      textQuery: `${get("name")}, ${get("address")}`,
      locationBias: { circle: { center: { latitude: num("lat"), longitude: num("lng") }, radius: 500 } },
      pageSize: 1,
    }),
  });
  if (!res.ok) {
    console.error(`${slug}: ${res.status} ${await res.text()}`);
    continue;
  }
  const p = (await res.json()).places?.[0];
  if (!p) {
    console.log(`${slug}: no match`);
    continue;
  }
  console.log(`${slug}: placeId: "${p.id}",  // ${p.displayName?.text} · ${p.formattedAddress} · ${p.rating} (${p.userRatingCount})`);
}

function readEnvLocal() {
  try {
    return readFileSync(new URL("../.env.local", import.meta.url), "utf8").match(/^GOOGLE_MAPS_API_KEY=(.+)$/m)?.[1]?.trim();
  } catch {
    return undefined;
  }
}
