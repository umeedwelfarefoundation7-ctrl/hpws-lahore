import { cn } from "@/lib/cn";

type Tone = "crimson" | "neutral" | "success" | "warning";

const tones: Record<Tone, string> = {
  crimson: "bg-coral text-crimson-700",
  neutral: "bg-surface-2 text-muted border border-app",
  success: "bg-emerald-100 text-emerald-800",
  warning: "bg-amber-100 text-amber-800",
};

export default function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
