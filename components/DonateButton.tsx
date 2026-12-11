"use client";

import { Heart } from "lucide-react";
import Button from "./ui/Button";
import { useDonation, type DonationType } from "./DonationContext";

/**
 * Reusable button that opens the donation modal, optionally pre-selecting
 * General or Zakat. Used in the navbar, hero and donations page.
 */
export default function DonateButton({
  type = "general",
  size = "md",
  variant = "primary",
  className,
  label = "Donate Now",
  withIcon = true,
}: {
  type?: DonationType;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "outline" | "ghost";
  className?: string;
  label?: string;
  withIcon?: boolean;
}) {
  const { open } = useDonation();
  return (
    <Button size={size} variant={variant} className={className} onClick={() => open(type)}>
      {withIcon && <Heart className="h-4 w-4" aria-hidden="true" />}
      {label}
    </Button>
  );
}
