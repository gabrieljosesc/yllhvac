"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { getSupabase } from "@/lib/supabase";
import { CONSENT_TEXT } from "@/data/newsletter";

const Schema = z.object({
  email: z.string().trim().email("Please enter a valid email.").max(200),
  consent: z.literal("on", { message: "Please tick the box so we have your permission to email you." }),
  // Honeypot
  website: z.string().max(0).optional(),
});

export type NewsletterState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"email" | "consent", string>>;
  /** Echoed back on error so the form can keep what the person typed. */
  values?: { email: string; consent: boolean };
};

export async function subscribe(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const raw = Object.fromEntries(formData.entries());
  const values = { email: String(raw.email ?? ""), consent: raw.consent === "on" };
  const parsed = Schema.safeParse(raw);
  if (!parsed.success) {
    const errors: NewsletterState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "website") return { status: "success", message: "Thanks, you are on the list." }; // bot
      if (key === "email" || key === "consent") errors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the form.", errors, values };
  }

  const h = await headers();
  const record = {
    email: parsed.data.email.toLowerCase(),
    consent_text: CONSENT_TEXT,
    source_path: h.get("referer") ? new URL(h.get("referer")!).pathname : null,
    user_agent: h.get("user-agent"),
  };

  const supabase = getSupabase();
  if (!supabase) {
    console.info("[newsletter] Supabase not configured; subscriber not persisted:", record.email);
    return { status: "success", message: "Thanks, you are on the list." };
  }

  const { error } = await supabase.from("subscribers").insert(record);
  if (error && error.code !== "23505") {
    // 23505 = already subscribed; treat as success so the address cannot be probed.
    console.error("[newsletter] insert failed", error);
    return { status: "error", message: "Something went wrong. Please try again in a moment.", values };
  }
  return { status: "success", message: "Thanks, you are on the list. We only write when there is something worth knowing." };
}
