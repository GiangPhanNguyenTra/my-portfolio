"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Toast } from "@/components/ui/Toast";
import { siteConfig } from "@/config/site";

type ContactSectionProps = {
  t: (key: string) => string;
};

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const INITIAL_FORM: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const CONTACT_CHANNELS = [
  {
    badge: "@",
    highlight: true,
    label: siteConfig.emailText,
    href: siteConfig.email,
    external: false,
  },
  {
    badge: "☎",
    highlight: false,
    label: siteConfig.phoneText,
    href: siteConfig.phoneHref,
    external: false,
  },
  {
    badge: "gh",
    highlight: false,
    label: siteConfig.githubLabel,
    href: siteConfig.githubUrl,
    external: true,
  },
] as const;

export function ContactSection({ t }: ContactSectionProps) {
  const [form, setForm] = useState<FormValues>(INITIAL_FORM);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setForm(INITIAL_FORM);
    setToastMessage(t("contact.toastSent"));
    window.setTimeout(() => setToastMessage(null), 3200);
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
              {t("contact.eyebrow")}
            </p>
            <h2 className="mb-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t("contact.title")}
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-muted sm:text-base">
              {t("contact.desc")}
            </p>

            <div className="space-y-3 font-mono text-sm">
              {CONTACT_CHANNELS.map((channel) => (
                <a
                  key={channel.href}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="surface-card flex items-center gap-3 rounded-xl p-4"
                >
                  <span
                    className={
                      channel.highlight
                        ? "flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] font-bold text-[var(--accent-ink)]"
                        : "elevated-pill flex h-9 w-9 items-center justify-center rounded-lg font-bold"
                    }
                  >
                    {channel.badge}
                  </span>
                  <span className="truncate">{channel.label}</span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="surface-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
                    {t("contact.formName")}
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder={t("contact.placeholderName")}
                    className="elevated-pill w-full rounded-xl px-4 py-3 text-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
                    {t("contact.formEmail")}
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder={t("contact.placeholderEmail")}
                    className="elevated-pill w-full rounded-xl px-4 py-3 text-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
                  {t("contact.formSubject")}
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder={t("contact.placeholderSubject")}
                  className="elevated-pill w-full rounded-xl px-4 py-3 text-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
                  {t("contact.formMessage")}
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder={t("contact.placeholderMessage")}
                  className="elevated-pill w-full resize-none rounded-xl px-4 py-3 text-sm transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="accent-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-8 py-3 font-display text-sm font-semibold sm:w-auto"
              >
                <span>{t("contact.send")}</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      <Toast message={toastMessage} />
    </section>
  );
}
