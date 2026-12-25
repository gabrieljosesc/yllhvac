import { cacheLife } from "next/cache";
import { locations, type Location } from "@/data/locations";

/**
 * Live Google ratings for the ten listings.
 *
 * Numbers come from the Places API (New) and are cached for a day, so every
 * page that shows a rating re-renders with fresh figures daily without a
 * database or a cron job. When the key is missing or Google fails, the
 * snapshot in src/data/locations.ts is used instead and the result is
 * retried much sooner.
 */

export type LiveRating = { rating: number; reviews: number; placeId: string };

export type LiveRatings = {
  /** Keyed by location slug. Empty when nothing could be fetched. */
  bySlug: Record<string, LiveRating>;
  /** ISO timestamp of the fetch, or null when the snapshot is in use. */
  fetchedAt: string | null;
};

export type RatedLocation = Location & { live: boolean };

export type NetworkStats = {
  locations: number;
  reviews: number;
  averageRating: number;
  photos: number;
  /** ISO date of the figures: the live fetch, or the snapshot date. */
  asOf: string;
  live: boolean;
};

const SNAPSHOT_DATE = "2026-12-08";
const PLACES = "https://places.googleapis.com/v1";
const FIELDS = "id,rating,userRatingCount";

type PlaceResult = { id?: string; rating?: number; userRatingCount?: number; displayName?: { text?: string } };

async function fetchPlace(key: string, l: Location): Promise<LiveRating | null> {
  const headers = { "X-Goog-Api-Key": key, "Content-Type": "application/json" };
  let place: PlaceResult | undefined;

  if (l.placeId) {
    const res = await fetch(`${PLACES}/places/${encodeURIComponent(l.placeId)}`, {
      headers: { ...headers, "X-Goog-FieldMask": FIELDS },
    });
    if (!res.ok) throw new Error(`${l.slug}: details ${res.status} ${await res.text()}`);
    place = (await res.json()) as PlaceResult;
  } else {
    // No pinned Place ID yet: find the listing by name and address near its pin.
    const res = await fetch(`${PLACES}/places:searchText`, {
      method: "POST",
      headers: { ...headers, "X-Goog-FieldMask": FIELDS.split(",").map((f) => `places.${f}`).join(",") + ",places.displayName" },
      body: JSON.stringify({
        textQuery: `${l.name}, ${l.address}`,
        locationBias: { circle: { center: { latitude: l.lat, longitude: l.lng }, radius: 500 } },
        pageSize: 1,
      }),
    });
    if (!res.ok) throw new Error(`${l.slug}: search ${res.status} ${await res.text()}`);
    const data = (await res.json()) as { places?: PlaceResult[] };
    place = data.places?.[0];
    if (place?.id) console.info(`[ratings] ${l.slug} resolved to place ${place.id} (${place.displayName?.text ?? "?"}); pin it in locations.ts`);
  }

  if (!place?.id || typeof place.rating !== "number" || typeof place.userRatingCount !== "number") return null;
  return { rating: place.rating, reviews: place.userRatingCount, placeId: place.id };
}

export async function getLiveRatings(): Promise<LiveRatings> {
  "use cache";
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    cacheLife("days");
    return { bySlug: {}, fetchedAt: null };
  }

  const results = await Promise.allSettled(locations.map((l) => fetchPlace(key, l)));
  const bySlug: Record<string, LiveRating> = {};
  let failures = 0;
  results.forEach((r, i) => {
    if (r.status === "fulfilled" && r.value) bySlug[locations[i].slug] = r.value;
    else {
      failures++;
      console.error("[ratings] fetch failed", r.status === "rejected" ? r.reason : `${locations[i].slug}: empty result`);
    }
  });

  // Full success: hold for a day. Any failure: keep what we got, retry soon.
  if (failures === 0) cacheLife("days");
  else cacheLife({ stale: 300, revalidate: 900, expire: 86400 });

  return { bySlug, fetchedAt: Object.keys(bySlug).length ? new Date().toISOString() : null };
}

function merge(l: Location, live: LiveRatings): RatedLocation {
  const r = live.bySlug[l.slug];
  if (!r) return { ...l, live: false };
  return { ...l, rating: r.rating, reviews: r.reviews, placeId: l.placeId ?? r.placeId, live: true };
}

/** All ten locations with live figures where available, in data-file order. */
export async function getRatedLocations(): Promise<RatedLocation[]> {
  const live = await getLiveRatings();
  return locations.map((l) => merge(l, live));
}

export async function getRatedLocation(slug: string): Promise<RatedLocation | undefined> {
  const l = locations.find((x) => x.slug === slug);
  if (!l) return undefined;
  return merge(l, await getLiveRatings());
}

export async function getNetworkStats(): Promise<NetworkStats> {
  const live = await getLiveRatings();
  const rated = locations.map((l) => merge(l, live));
  const reviews = rated.reduce((a, l) => a + l.reviews, 0);
  const weighted = rated.reduce((a, l) => a + l.rating * l.reviews, 0);
  return {
    locations: rated.length,
    reviews,
    averageRating: Number((weighted / reviews).toFixed(2)),
    photos: rated.reduce((a, l) => a + l.gallery.length, 0),
    asOf: live.fetchedAt ? live.fetchedAt.slice(0, 10) : SNAPSHOT_DATE,
    live: live.fetchedAt !== null,
  };
}

/** Direct "write a review" link; falls back to the Maps listing until a Place ID is known. */
export function reviewUrl(l: Pick<Location, "cid" | "placeId">): string {
  return l.placeId
    ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(l.placeId)}`
    : `https://www.google.com/maps?cid=${l.cid}`;
}

/** "26 December 2026" style label for an ISO date. */
export function asOfLabel(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-CA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
