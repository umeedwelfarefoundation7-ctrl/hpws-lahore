"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [copied, setCopied] = useState(false);
  const isPlaceholder = value.startsWith("[");

  const copy = async () => {
    if (isPlaceholder) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard may be unavailable */
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-app bg-surface-2 px-3 py-2">
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="truncate text-sm font-medium text-body">{value}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        disabled={isPlaceholder}
        aria-label={`Copy ${label}`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-app bg-surface text-muted transition hover:text-crimson disabled:opacity-40"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
