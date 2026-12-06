"use client";

import { useActionState, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { services } from "@/lib/services";
import { ArrowIcon, CheckIcon, ServiceIcon } from "@/components/Icons";
import { sendQuote, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const params = useSearchParams();
  const preselected = params.get("service");
  const [state, action, pending] = useActionState(sendQuote, initial);
  const [startedAt, setStartedAt] = useState(0);

  useEffect(() => setStartedAt(Date.now()), []);

  if (state.status === "success" && state.message) {
    return (
      <div role="status" className="rounded-card bg-ink p-8 text-canvas sm:p-12">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ink">
          <CheckIcon className="h-6 w-6" />
        </span>
        <p className="heading mt-8 text-[30px]">Demande envoyée.</p>
        <p className="mt-4 max-w-md text-canvas/75">{state.message}</p>
      </div>
    );
  }

  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="rounded-card border border-mist p-6 sm:p-10">
      <input type="hidden" name="started_at" value={startedAt} />
      {/* Champ piège anti-spam */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Site web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom et prénom" name="name" autoComplete="name" required error={err.name} />
        <Field label="Entreprise" name="company" autoComplete="organization" />
        <Field label="Téléphone" name="phone" type="tel" autoComplete="tel" required error={err.phone} />
        <Field label="E-mail" name="email" type="email" autoComplete="email" required error={err.email} />
      </div>

      <fieldset className="mt-8">
        <legend className="mb-3 text-[15px] font-medium">
          Service(s) souhaité(s) <span className="text-gold-dark">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <label key={s.slug} className="cursor-pointer">
              <input
                type="checkbox"
                name="services"
                value={s.slug}
                defaultChecked={preselected === s.slug}
                className="peer sr-only"
              />
              <span className="inline-flex items-center gap-2 rounded-[48px] border border-mist py-2 pl-2.5 pr-4 text-[15px] transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-canvas peer-focus-visible:ring-2 peer-focus-visible:ring-gold">
                <ServiceIcon name={s.icon} className="h-4.5 w-4.5" />
                {s.title}
              </span>
            </label>
          ))}
        </div>
        {err.services && <p className="mt-2 text-[14px] text-red-700">{err.services}</p>}
      </fieldset>

      <div className="mt-8">
        <label htmlFor="message" className="mb-2 block text-[15px] font-medium">
          Message <span className="text-gold-dark">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Type de site, surface, nombre d’accès, de caméras ou de véhicules, délais…"
          aria-invalid={!!err.message}
          className="w-full resize-y rounded-[16px] border border-mist bg-canvas px-4 py-3 outline-none transition-colors placeholder:text-ink-soft/60 focus:border-ink"
        />
        {err.message && <p className="mt-2 text-[14px] text-red-700">{err.message}</p>}
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="mt-6 rounded-xl bg-ash px-4 py-3 text-[15px]">
          {state.message}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-ink-soft">Vos données servent uniquement à traiter votre demande.</p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-3 self-start rounded-[44px] bg-gold py-1.5 pl-1.5 pr-6 text-[15px] font-medium text-ink transition-colors hover:bg-gold-dark hover:text-canvas disabled:opacity-60"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-gold transition-transform group-hover:rotate-45">
            <ArrowIcon className="h-4 w-4" />
          </span>
          {pending ? "Envoi en cours…" : "Envoyer ma demande"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[15px] font-medium">
        {label} {required && <span className="text-gold-dark">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        className="w-full rounded-[16px] border border-mist bg-canvas px-4 py-3 outline-none transition-colors focus:border-ink aria-[invalid=true]:border-red-700"
      />
      {error && <p className="mt-2 text-[14px] text-red-700">{error}</p>}
    </div>
  );
}
