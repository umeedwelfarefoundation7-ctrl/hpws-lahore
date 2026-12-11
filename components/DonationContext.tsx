"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type DonationType = "general" | "zakat";

interface DonationContextValue {
  isOpen: boolean;
  initialType: DonationType;
  open: (type?: DonationType) => void;
  close: () => void;
}

const DonationContext = createContext<DonationContextValue | undefined>(undefined);

export function DonationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialType, setInitialType] = useState<DonationType>("general");

  const open = useCallback((type: DonationType = "general") => {
    setInitialType(type);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, initialType, open, close }),
    [isOpen, initialType, open, close]
  );

  return (
    <DonationContext.Provider value={value}>{children}</DonationContext.Provider>
  );
}

export function useDonation() {
  const ctx = useContext(DonationContext);
  if (!ctx) throw new Error("useDonation must be used within a DonationProvider");
  return ctx;
}
