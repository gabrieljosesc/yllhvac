"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { getSupabase } from "@/lib/supabase";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { REBATE_SERVICE } from "@/data/rebates";
import { notifyLead } from "@/lib/notify";

const LeadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s()+.-]{7,20}$/, "Please enter a valid phone number."),
  email: z.string().trim().email("Please enter a valid email.").max(200).or(z.literal("")),
  postal: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]\d[A-Z] ?\d[A-Z]\d$/, "Please enter a valid Ontario postal code.")
    .or(z.literal("")),
  service: z.enum(["", ...services.map((s) => s.slug), REBATE_SERVICE.slug] as [string, ...string[]]),
  location: z.enum(["", ...locations.map((l) => l.slug)] as [string, ...string[]]),
  urgency: z.enum(["routine", "soon", "emergency"]),
  message: z.string().trim().max(2000),
  // Honeypot: real users never fill this.
  company: z.string().max(0).optional(),
});

export type LeadState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<keyof z.infer<typeof LeadSchema>, string>>;
};

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = LeadSchema.safeParse(raw);

  if (!parsed.success) {
    const errors: LeadState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof z.infer<typeof LeadSchema>;
      if (!errors[key]) errors[key] = issue.message;
    }
    if (errors.company) return { status: "success", message: "Thanks, we will be in touch." }; // silently drop bots
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }

  const data = parsed.data;
  const h = await headers();
  const record = {
    name: data.name,
    phone: data.phone,
    email: data.email || null,
    postal_code: data.postal || null,
    service: data.service || null,
    location_slug: data.location || null,
    urgency: data.urgency,
    message: data.message || null,
    source_path: h.get("referer") ? new URL(h.get("referer")!).pathname : null,
    user_agent: h.get("user-agent"),
  };

  const supabase = getSupabase();
  if (!supabase) {
    // Supabase not configured yet (local review). Log and succeed so the UX can be tested.
    console.info("[lead] Supabase not configured; lead not persisted:", { ...record, user_agent: undefined });
    await notifyLead(record);
    return {
      status: "success",
      message: "Thanks, your request has been received. A dispatcher will call you shortly.",
    };
  }

  const { error } = await supabase.from("leads").insert(record);
  if (error) {
    console.error("[lead] insert failed", error);
    return {
      status: "error",
      message: "Something went wrong sending your request. Please call your local team instead.",
    };
  }

  // Email the office. Failures are logged inside and never block the customer.
  await notifyLead(record);

  return {
    status: "success",
    message: "Thanks, your request has been received. A dispatcher will call you shortly.",
  };
}
