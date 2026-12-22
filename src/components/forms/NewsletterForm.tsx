"use client";

import { useActionState, useId } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { subscribe, type NewsletterState } from "@/app/actions/newsletter";
import { Button } from "@/components/ui/Button";
import { CONSENT_TEXT } from "@/data/newsletter";

const initial: NewsletterState = { status: "idle" };

/**
 * Newsletter signup with express consent (CASL): the box is unticked by
 * default, the wording says who is sending what, and the stored consent
 * text matches what the person saw.
 */
export function NewsletterForm({ inverse = false, className = "" }: { inverse?: boolean; className?: string }) {
  const [state, action, pending] = useActionState(subscribe, initial);
  const id = useId();

  const text = inverse ? "text-paper" : "text-ink";
  const muted = inverse ? "text-paper/60" : "text-mute";
  const input = inverse
    ? "border-paper/20 bg-paper/5 text-paper placeholder:text-paper/40 focus:border-paper/60"
    : "border-line bg-white text-ink placeholder:text-mute/70 focus:border-ink";

  if (state.status === "success") {
    return (
      <div className={`flex items-start gap-3 ${className}`} role="status">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
        <p className={`text-[0.9375rem] ${text}`}>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className={className}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            defaultValue={state.values?.email ?? ""}
            aria-invalid={state.errors?.email ? true : undefined}
            aria-describedby={state.errors?.email ? `${id}-email-error` : undefined}
            className={`h-12 w-full rounded-[var(--radius-sm)] border px-4 text-[0.9375rem] transition-colors ${input}`}
          />
          {state.errors?.email && <p id={`${id}-email-error`} className="mt-1.5 text-xs text-ember">{state.errors.email}</p>}
        </div>
        <Button type="submit" size="lg" disabled={pending} className="sm:shrink-0">
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {pending ? "Saving…" : "Subscribe"}
        </Button>
      </div>

      <label htmlFor={`${id}-consent`} className={`mt-4 flex cursor-pointer items-start gap-3 text-sm leading-relaxed ${muted}`}>
        <input id={`${id}-consent`} name="consent" type="checkbox" defaultChecked={state.values?.consent ?? false} className="mt-0.5 h-4 w-4 shrink-0 accent-[#1b6fe3]" />
        <span>{CONSENT_TEXT}</span>
      </label>
      {state.errors?.consent && <p className="mt-1.5 text-xs text-ember">{state.errors.consent}</p>}

      {/* Honeypot */}
      <div className="absolute -left-[9999px] top-0" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && !state.errors?.email && !state.errors?.consent && (
        <p role="alert" className="mt-3 text-sm text-ember">{state.message}</p>
      )}
    </form>
  );
}
