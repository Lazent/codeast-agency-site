import emailjs from "@emailjs/browser";
import { LEGAL } from "./legal";
import { CONTENT } from "./content";

/**
 * Wysyłka formularza kontaktowego.
 *  - Tryb 1 (domyślny): EmailJS, bez własnego backendu.
 *  - Tryb 2: jeśli ustawisz VITE_CONTACT_ENDPOINT (np. przyszłe API w ASP.NET Core),
 *    formularz wyśle JSON metodą POST na ten adres.
 * Konfiguracja: .env (patrz .env.example) i SETUP.md.
 */

export class ContactError extends Error {
  userMessage?: string;
  constructor(message: string, userMessage?: string) {
    super(message);
    this.userMessage = userMessage;
  }
}

const env = import.meta.env;
const COOLDOWN_MS = 60_000;
const LAST_SEND_KEY = "codeast_last_send";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (v: FormDataEntryValue | undefined, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function sendContact(raw: Record<string, FormDataEntryValue>): Promise<void> {
  const name = clean(raw.name, 120);
  const email = clean(raw.email, 254);
  const message = clean(raw.message, 5000);

  if (!name || !EMAIL_RE.test(email) || message.length < 10) {
    throw new ContactError("invalid", "Sprawdź imię, adres e-mail i treść wiadomości (minimum 10 znaków).");
  }

  try {
    const last = Number(localStorage.getItem(LAST_SEND_KEY) ?? 0);
    if (Date.now() - last < COOLDOWN_MS) {
      throw new ContactError("cooldown", "Wiadomość została już przed chwilą wysłana. Odczekaj minutę i spróbuj ponownie.");
    }
  } catch (e) {
    if (e instanceof ContactError) throw e;
  }

  const params = {
    from_name: name,
    from_email: email,
    reply_to: email,
    company: clean(raw.company) || "—",
    phone: clean(raw.phone, 40) || "—",
    project_type: clean(raw.projectType),
    budget: clean(raw.budget),
    timeline: clean(raw.timeline),
    message,
    nda_requested: raw.nda === "on" ? "Tak: prosi o NDA przed dalszą rozmową" : "Nie",
    consent_text: CONTENT.form.rodo,
    consent_at: new Date().toISOString(),
    policy_version: LEGAL.version,
    page_url: window.location.href,
    to_email: email, // używane w szablonie auto-odpowiedzi
  };

  if (env.VITE_CONTACT_ENDPOINT) {
    const res = await fetch(env.VITE_CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    if (!res.ok) throw new ContactError(`endpoint ${res.status}`);
  } else {
    const service = env.VITE_EMAILJS_SERVICE_ID;
    const template = env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = env.VITE_EMAILJS_PUBLIC_KEY;
    if (!service || !template || !publicKey) {
      console.error("[contact] Brak konfiguracji EmailJS. Uzupełnij VITE_EMAILJS_* w pliku .env (patrz SETUP.md).");
      throw new ContactError("config");
    }

    await emailjs.send(service, template, params, { publicKey });

    // opcjonalna auto-odpowiedź do klienta (błąd nie przerywa wysyłki)
    const autoreply = env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
    if (autoreply) {
      emailjs.send(service, autoreply, params, { publicKey }).catch(() => undefined);
    }
  }

  try {
    localStorage.setItem(LAST_SEND_KEY, String(Date.now()));
  } catch {
    /* tryb prywatny */
  }
}