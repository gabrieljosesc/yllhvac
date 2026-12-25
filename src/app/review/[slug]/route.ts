import { NextResponse } from "next/server";
import { getRatedLocation, reviewUrl } from "@/lib/ratings";

/** Short link for texts: /review/vaughan opens Google's review box for that listing. */
export async function GET(_req: Request, ctx: RouteContext<"/review/[slug]">) {
  const { slug } = await ctx.params;
  const l = await getRatedLocation(slug);
  if (!l) return NextResponse.redirect(new URL("/review", process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"), 307);
  return NextResponse.redirect(reviewUrl(l), 307);
}
