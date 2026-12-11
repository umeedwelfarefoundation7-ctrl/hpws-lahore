"use client";

import { useState } from "react";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import Button from "./ui/Button";

// 0311 1333031 in international format (Pakistan +92, no leading 0, no spaces or +)
const WHATSAPP_NUMBER = "923111333031";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [waUrl, setWaUrl] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = [
      "Assalam o Alaikum HPWS,",
      "",
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      "",
      form.message.trim(),
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setWaUrl(url);
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (sent) {
    return (
      <div className="rounded-[var(--radius-card)] border border-app bg-surface p-8 text-center">
        <CheckCircle2
          className="mx-auto h-12 w-12 text-emerald-600"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-lg font-semibold text-body">
          Opening WhatsApp…
        </h3>
        <p className="mt-2 text-sm text-muted">
          Thank you, {form.name || "friend"}. Your message is ready in WhatsApp
          — press send there to deliver it to HPWS. If WhatsApp did not open,
          use the button below.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-white hover:bg-crimson-600"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Open
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="text-sm font-semibold text-crimson hover:underline"
          >
            Edit message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[var(--radius-card)] border border-app bg-surface p-6"
    >
      <div className="grid gap-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-body">
            Name
          </label>
          <input
            id="name"
            required
            value={form.name}
            onChange={update("name")}
            className="mt-1.5 w-full rounded-lg border border-app bg-surface px-3 py-2 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-body">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            className="mt-1.5 w-full rounded-lg border border-app bg-surface px-3 py-2 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30"
          />
        </div>
        <div>
          <label htmlFor="message" className="text-sm font-medium text-body">
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={form.message}
            onChange={update("message")}
            className="mt-1.5 w-full rounded-lg border border-app bg-surface px-3 py-2 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30"
          />
        </div>
        <Button type="submit" className="w-full">
          <Send className="h-4 w-4" aria-hidden="true" /> Send via WhatsApp
        </Button>
      </div>
    </form>
  );
}
