import { locationBySlug } from "@/data/locations";
import { services } from "@/data/services";
import { REBATE_SERVICE } from "@/data/rebates";
import { site } from "@/data/site";

/**
 * Emails each new lead to the office via Resend (https://resend.com).
 * Configure RESEND_API_KEY, LEAD_NOTIFY_TO (comma-separated) and
 * LEAD_NOTIFY_FROM (an address on a domain verified in Resend).
 * Never throws: a failed email must not fail the customer's submission.
 */

export type LeadRecord = {
  name: string;
  phone: string;
  email: string | null;
  postal_code: string | null;
  service: string | null;
  location_slug: string | null;
  urgency: "routine" | "soon" | "emergency";
  message: string | null;
  source_path: string | null;
};

const URGENCY: Record<LeadRecord["urgency"], string> = {
  routine: "Routine",
  soon: "Within a few days",
  emergency: "EMERGENCY, no heat or cooling",
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function serviceName(slug: string | null) {
  if (!slug) return "Not specified";
  if (slug === REBATE_SERVICE.slug) return REBATE_SERVICE.name;
  return services.find((s) => s.slug === slug)?.name ?? slug;
}

export async function notifyLead(lead: LeadRecord): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = (process.env.LEAD_NOTIFY_TO ?? site.email).split(",").map((s) => s.trim()).filter(Boolean);
  const from = process.env.LEAD_NOTIFY_FROM ?? `YLL Website <leads@${new URL(site.url).hostname.replace(/^www\./, "")}>`;
  if (!key) {
    console.info("[lead] RESEND_API_KEY not set; notification skipped for", lead.name);
    return;
  }

  const loc = lead.location_slug ? locationBySlug(lead.location_slug) : undefined;
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email ?? "Not given"],
    ["Postal code", lead.postal_code ?? "Not given"],
    ["Service", serviceName(lead.service)],
    ["Location", loc ? `${loc.name} (${loc.city})` : "Not chosen"],
    ["Urgency", URGENCY[lead.urgency]],
    ["Message", lead.message ?? "None"],
    ["Sent from", lead.source_path ? `${site.url}${lead.source_path}` : site.url],
  ];

  const subject = `${lead.urgency === "emergency" ? "EMERGENCY lead" : "New lead"}: ${lead.name} · ${serviceName(lead.service)}${loc ? ` · ${loc.city}` : ""}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<!doctype html><html><body style="font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0e1a2b;line-height:1.5">
<h2 style="margin:0 0 16px;font-size:18px">${esc(subject)}</h2>
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:15px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:6px 16px 6px 0;color:#6b7280;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;vertical-align:top">${esc(v).replace(/\n/g, "<br>")}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:20px 0 0;font-size:13px;color:#6b7280">Call back: <a href="tel:${esc(lead.phone.replace(/[^\d+]/g, ""))}">${esc(lead.phone)}</a>${lead.email ? ` · reply to this email to reach the customer` : ""}</p>
</body></html>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject, html, text, ...(lead.email ? { reply_to: lead.email } : {}) }),
    });
    if (!res.ok) console.error("[lead] email failed", res.status, await res.text());
  } catch (err) {
    console.error("[lead] email failed", err);
  }
}
