"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Bot, MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { pick } from "@/lib/i18n";
import { retrieve } from "@/lib/clientRetrieval";
import { cn } from "@/lib/cn";
import { useLang } from "./LanguageProvider";
import { useT } from "./useT";
import LanguageSwitcher from "./LanguageSwitcher";

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  related?: { id: number; text: string }[];
  emergency?: boolean;
  category?: string;
}

const STARTER_QUESTIONS = [
  {
    en: "What is hemophilia?",
    ur: "ہیموفیلیا کیا ہے؟",
    roman: "Hemophilia kya hai?",
  },
  {
    en: "How do I register as a patient?",
    ur: "مریض کے طور پر رجسٹریشن کیسے کریں؟",
    roman: "Patient registration kaise karein?",
  },
  {
    en: "How can I donate or give Zakat?",
    ur: "میں عطیہ یا زکوٰۃ کیسے دے سکتا ہوں؟",
    roman: "Main donation ya zakat kaise de sakta hoon?",
  },
  {
    en: "What is the helpline and address?",
    ur: "ہیلپ لائن اور پتہ کیا ہے؟",
    roman: "Helpline aur address kya hai?",
  },
];

const SESSION_KEY = "hpws-chat-history";

export default function Chatbot() {
  const { lang, dir } = useLang();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  // Restore history for the current browser session.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(messages));
    } catch {
      /* ignore */
    }
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", text: trimmed };
    const result = retrieve(trimmed);
    const botMsgs: ChatMessage[] = [];

    if (result.emergency) {
      botMsgs.push({
        id: crypto.randomUUID(),
        role: "bot",
        text: pick(result.emergency.guidance, lang),
        emergency: true,
      });
    }

    if (result.best && !result.belowThreshold) {
      botMsgs.push({
        id: crypto.randomUUID(),
        role: "bot",
        text: pick(result.best.answer, lang),
        category: result.best.category,
        related: result.related.map((r) => ({ id: r.id, text: pick(r.question, lang) })),
      });
    } else if (!result.emergency) {
      botMsgs.push({
        id: crypto.randomUUID(),
        role: "bot",
        text: t("chat_fallback"),
        related: result.related.map((r) => ({ id: r.id, text: pick(r.question, lang) })),
      });
    }

    setMessages((m) => [...m, userMsg, ...botMsgs]);
    setInput("");
  };

  const reset = () => {
    setMessages([]);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  };

  const welcome = t("chat_welcome");

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-crimson text-white shadow-lg transition hover:bg-crimson-600 focus-visible:ring-4 focus-visible:ring-crimson/30"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && (
        <div
          dir={dir}
          role="dialog"
          aria-label={t("chat_title")}
          className="fixed bottom-24 right-5 z-40 flex h-[34rem] w-[min(92vw,24rem)] flex-col overflow-hidden rounded-2xl border border-app bg-surface shadow-2xl"
        >
          <div className="border-b border-app bg-surface-2 px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-crimson text-white">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-body">{t("chat_title")}</p>
                  <p className="text-[11px] text-muted">{t("chat_subtitle")}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={reset}
                  aria-label={t("chat_reset")}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-crimson"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-surface hover:text-crimson"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-2">
              <LanguageSwitcher />
            </div>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <Bubble message={{ id: "welcome", role: "bot", text: welcome }} onRelated={send} />
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5">
                {STARTER_QUESTIONS.map((q) => {
                  const label = pick(q, lang);
                  return (
                    <button
                      key={q.en}
                      type="button"
                      onClick={() => send(label)}
                      className="rounded-full border border-app bg-surface-2 px-3 py-1.5 text-start text-xs text-crimson transition hover:bg-coral/40"
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
            {messages.map((m) => (
              <Bubble key={m.id} message={m} onRelated={send} />
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-app p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("chat_placeholder")}
              aria-label={t("chat_placeholder")}
              className="min-w-0 flex-1 rounded-full border border-app bg-surface px-4 py-2 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label={t("btn_send")}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-crimson text-white transition hover:bg-crimson-600 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function Bubble({
  message,
  onRelated,
}: {
  message: ChatMessage;
  onRelated: (q: string) => void;
}) {
  const t = useT();
  const isUser = message.role === "user";

  if (message.emergency) {
    return (
      <div className="rounded-xl border border-red-400 bg-red-50 p-3 text-sm text-red-900 dark:border-red-500/60 dark:bg-red-950/50 dark:text-red-200">
        <div className="mb-1 flex items-center gap-2 font-semibold">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" /> {t("chat_emergency")}
        </div>
        {message.text}
      </div>
    );
  }

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm",
          isUser ? "bg-crimson text-white" : "bg-surface-2 text-body"
        )}
      >
        <p className="whitespace-pre-wrap">{message.text}</p>
        {message.category && message.category !== "assistant" && (
          <span className="mt-2 inline-block rounded-full bg-surface px-2 py-0.5 text-[11px] font-medium capitalize text-muted">
            {message.category}
          </span>
        )}
        {message.related && message.related.length > 0 && (
          <div className="mt-3 border-t border-app pt-2">
            <p className="mb-1.5 text-[11px] font-semibold text-muted">
              {t("chat_related")}
            </p>
            <div className="flex flex-col gap-1.5">
              {message.related.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onRelated(r.text)}
                  className="rounded-lg bg-surface px-2.5 py-1.5 text-start text-xs text-crimson hover:bg-coral/50"
                >
                  {r.text}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
