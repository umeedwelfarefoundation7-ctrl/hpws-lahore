import type { Metadata } from "next";
import DonationsView from "@/components/views/DonationsView";

export const metadata: Metadata = {
  title: "Donations & Zakat",
  description: "Donate to HPWS via BankIslami, or give Zakat. Zakat is kept separate from general donations.",
};

export default function Page() {
  return <DonationsView />;
}
