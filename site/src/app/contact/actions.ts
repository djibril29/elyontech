"use server";

import { services } from "@/lib/services";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "phone" | "email" | "services" | "message", string>>;
};

const MIN_FILL_MS = 3000;

export async function sendQuote(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Anti-spam : champ piège invisible + délai minimal de remplissage
  if (formData.get("website")) return { status: "success" };
  const startedAt = Number(formData.get("started_at") ?? 0);
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: "Merci de patienter quelques secondes avant d’envoyer le formulaire." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const chosen = formData.getAll("services").map(String).filter((s) => services.some((x) => x.slug === s));

  const errors: ContactState["errors"] = {};
  if (name.length < 2) errors.name = "Indiquez votre nom et prénom.";
  if (!/^[+\d][\d\s().-]{6,}$/.test(phone)) errors.phone = "Numéro de téléphone invalide.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Adresse e-mail invalide.";
  if (chosen.length === 0) errors.services = "Choisissez au moins un service.";
  if (message.length < 10) errors.message = "Décrivez votre besoin en quelques mots.";
  if (Object.keys(errors).length) return { status: "error", errors, message: "Certains champs sont à corriger." };

  const payload = {
    name,
    company,
    phone,
    email,
    services: chosen.map((s) => services.find((x) => x.slug === s)!.title),
    message: message.slice(0, 5000),
    receivedAt: new Date().toISOString(),
  };

  // TODO : brancher l'envoi réel (Resend, SMTP, CRM…). Exemple avec Resend :
  //   await resend.emails.send({ from, to: site.contact.email, subject: "Demande de devis", text: ... })
  // Aucune donnée personnelle dans les journaux de production : seulement des métadonnées.
  if (process.env.NODE_ENV === "production") {
    console.info("[devis] nouvelle demande", { services: payload.services, receivedAt: payload.receivedAt });
  } else {
    console.info("[devis] nouvelle demande (dev)", payload);
  }

  return {
    status: "success",
    message: "Merci ! Votre demande a bien été envoyée. Nous revenons vers vous rapidement pour planifier une visite technique.",
  };
}
