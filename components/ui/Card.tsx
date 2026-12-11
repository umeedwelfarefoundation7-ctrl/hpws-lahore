import { cn } from "@/lib/cn";

export default function Card({
  children,
  className,
  interactive = false,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={cn(
        "rounded-[var(--radius-card)] border border-app bg-surface p-6 shadow-sm",
        interactive && "transition hover:-translate-y-1 hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
}
