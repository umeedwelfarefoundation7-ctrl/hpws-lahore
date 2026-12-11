import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact HPWS — helpline, address and hours.",
};

export default function Page() {
  return <ContactView />;
}
