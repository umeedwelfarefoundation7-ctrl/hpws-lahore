import {
  Activity,
  Briefcase,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";

/**
 * Whitelisted icon map — lets data files reference icons by name as strings
 * without pulling the entire lucide library into the client bundle.
 */
const ICONS: Record<string, LucideIcon> = {
  GraduationCap,
  Briefcase,
  Activity,
  HeartPulse,
};

export default function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = ICONS[name] ?? HelpCircle;
  return <Cmp className={className} aria-hidden="true" />;
}
