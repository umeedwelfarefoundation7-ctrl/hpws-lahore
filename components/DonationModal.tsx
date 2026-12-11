"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, QrCode, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { useDonation, type DonationType } from "./DonationContext";
import CopyField from "./ui/CopyField";
import Button from "./ui/Button";

export default function DonationModal() {
  const { isOpen, initialType, close } = useDonation();
  const [type, setType] = useState<DonationType>(initialType);
  const [amount, setAmount] = useState<string>("");
  const [reference, setReference] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Reset to the requested tab each time the modal opens.
  useEffect(() => {
    if (isOpen) {
      setType(initialType);
      setSubmitted(false);
      setAmount("");
      setReference("");
    }
  }, [isOpen, initialType]);

  // Close on Escape and lock body scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  const config = type === "zakat" ? site.donations.zakat : site.donations.general;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close donation dialog"
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
        onClick={close}
      />

      <div
        ref={dialogRef}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-surface p-6 shadow-xl sm:rounded-2xl"
      >
        <div className="flex items-start justify-between">
          <h2 id="donation-modal-title" className="text-xl font-bold text-body">
            Make a contribution
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Type toggle */}
        <div
          role="tablist"
          aria-label="Donation type"
          className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-surface-2 p-1"
        >
          {(["general", "zakat"] as DonationType[]).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={type === t}
              onClick={() => setType(t)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                type === t ? "bg-crimson text-white" : "text-body hover:bg-surface"
              )}
            >
              {t === "general" ? "General Donation" : "Zakat"}
            </button>
          ))}
        </div>

        {submitted ? (
          <div className="mt-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-semibold text-body">Thank you</h3>
            <p className="mt-2 text-sm text-muted">
              Your {type === "zakat" ? "Zakat" : "donation"} confirmation has been
              noted{reference ? ` (ref: ${reference})` : ""}. Our team will
              acknowledge verified contributions. This is a confirmation of intent,
              not a payment transaction.
            </p>
            <Button className="mt-6 w-full" onClick={close}>
              Done
            </Button>
          </div>
        ) : (
          <>
            {/* Zakat note */}
            {type === "zakat" && (
              <p className="mt-4 rounded-lg bg-coral/60 px-3 py-2 text-xs text-crimson-700 dark:bg-crimson/15 dark:text-coral">
                {site.donations.zakat.eligibilityNote}
              </p>
            )}

            {/* Suggested amounts */}
            <div className="mt-5">
              <label className="text-sm font-medium text-body">
                Contribution amount ({config.currency})
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {config.suggestedAmounts.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAmount(String(a))}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium transition",
                      amount === String(a)
                        ? "border-crimson bg-crimson text-white"
                        : "border-app bg-surface text-body hover:bg-surface-2"
                    )}
                  >
                    {a.toLocaleString()}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min={0}
                inputMode="numeric"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Or enter a custom amount"
                className="mt-3 w-full rounded-lg border border-app bg-surface px-3 py-2 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30"
              />
            </div>

            {/* Verified payment details */}
            <div className="mt-6 space-y-2">
              <p className="text-sm font-semibold text-body">Payment details</p>
              <CopyField label="Account title" value={config.accountTitle} />
              <CopyField label="Bank name" value={config.bankName} />
              <CopyField label="IBAN" value={config.iban} />
              <CopyField label="Account number" value={config.accountNumber} />
            </div>

            {/* QR */}
            <div className="mt-4 flex items-center gap-3 rounded-lg border border-app bg-surface-2 p-3">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-app bg-surface">
                {config.qrImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={config.qrImage}
                    alt={`QR code for ${type} contributions`}
                    className="h-full w-full rounded-lg object-contain p-1"
                  />
                ) : (
                  <QrCode className="h-8 w-8 text-muted" aria-hidden="true" />
                )}
              </div>
              <p className="text-xs text-muted">
                {config.qrImage
                  ? "Scan the QR code with your banking app to contribute."
                  : "A verified QR code will appear here once provided by the administrator."}
              </p>
            </div>

            <p className="mt-4 text-xs text-muted">{config.instructions}</p>

            {/* Confirmation */}
            <div className="mt-4">
              <label className="text-sm font-medium text-body" htmlFor="txref">
                Transaction reference (optional)
              </label>
              <input
                id="txref"
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="e.g. your bank transfer reference"
                className="mt-2 w-full rounded-lg border border-app bg-surface px-3 py-2 text-sm text-body outline-none focus:ring-2 focus:ring-crimson/30"
              />
            </div>

            <Button className="mt-5 w-full" onClick={() => setSubmitted(true)}>
              Submit confirmation
            </Button>
            <p className="mt-3 text-center text-[11px] text-muted">
              Payments are made directly through your bank using the details above.
              This form only records your confirmation of intent.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
