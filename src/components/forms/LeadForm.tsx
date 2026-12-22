"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitLead, type LeadState } from "@/app/actions/leads";
import { Button } from "@/components/ui/Button";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { REBATE_SERVICE } from "@/data/rebates";

const initial: LeadState = { status: "idle" };

const field =
  "h-12 w-full rounded-[var(--radius-sm)] border border-line bg-white px-4 text-[0.9375rem] text-ink placeholder:text-mute/70 transition-colors focus:border-ink";
const label = "mb-2 block text-sm font-medium text-ink";

export function LeadForm({ defaultLocation = "", defaultService = "" }: { defaultLocation?: string; defaultService?: string }) {
  const [state, action, pending] = useActionState(submitLead, initial);

  if (state.status === "success") {
    return (
      <div className="rounded-[var(--radius-md)] border border-line bg-white p-8 text-center shadow-[var(--shadow-card)]">
        <CheckCircle2 className="mx-auto h-10 w-10 text-accent" />
        <h3 className="display-sm mt-4 text-ink">Request received</h3>
        <p className="mx-auto mt-2 max-w-sm text-[0.9375rem] text-mute">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="rounded-[var(--radius-md)] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={state.errors?.name}>
          <input id="name" name="name" autoComplete="name" required className={field} placeholder="Jordan Lee" />
        </Field>
        <Field id="phone" label="Phone" error={state.errors?.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={field} placeholder="416 555 0100" />
        </Field>
        <Field id="email" label="Email (optional)" error={state.errors?.email}>
          <input id="email" name="email" type="email" autoComplete="email" className={field} placeholder="you@example.com" />
        </Field>
        <Field id="postal" label="Postal code (optional)" error={state.errors?.postal}>
          <input id="postal" name="postal" autoComplete="postal-code" className={`${field} uppercase`} placeholder="M4M 3L1" />
        </Field>
        <Field id="service" label="What do you need?">
          <select id="service" name="service" defaultValue={defaultService} className={field}>
            <option value="">Not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
            <option value={REBATE_SERVICE.slug}>{REBATE_SERVICE.name}</option>
          </select>
        </Field>
        <Field id="location" label="Nearest location">
          <select id="location" name="location" defaultValue={defaultLocation} className={field}>
            <option value="">Route me to the nearest team</option>
            {locations.map((l) => (
              <option key={l.slug} value={l.slug}>{l.city} · {l.name}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>How urgent is it?</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {[
            ["routine", "Routine", "Quote, upgrade or maintenance"],
            ["soon", "This week", "Something is not right"],
            ["emergency", "Emergency", "No heat, no cooling, or a leak"],
          ].map(([value, title, desc]) => (
            <label key={value} className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border border-line p-3.5 transition-colors has-[:checked]:border-ink has-[:checked]:bg-bone/60">
              <input type="radio" name="urgency" value={value} defaultChecked={value === "routine"} className="mt-1 accent-[#1b6fe3]" />
              <span>
                <span className="block text-sm font-medium text-ink">{title}</span>
                <span className="block text-xs text-mute">{desc}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="message" label="Anything we should know? (optional)" error={state.errors?.message} className="mt-6">
        <textarea id="message" name="message" rows={4} className={`${field} h-auto py-3`} placeholder="Age of the equipment, what you are hearing or smelling, access notes…" />
      </Field>

      {/* Honeypot */}
      <div className="absolute -left-[9999px] top-0" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p role="alert" className="mt-5 rounded-[var(--radius-sm)] border border-ember/30 bg-ember/5 px-4 py-3 text-sm text-ember">
          {state.message}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {pending ? "Sending…" : "Send request"}
        </Button>
        <p className="text-xs text-mute">We reply by phone within business hours, faster for emergencies. No spam, ever.</p>
      </div>
    </form>
  );
}

function Field({
  id,
  label: text,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={label}>{text}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-ember">
          {error}
        </p>
      )}
    </div>
  );
}
