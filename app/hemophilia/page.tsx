import type { Metadata } from "next";
import HemophiliaView from "@/components/views/HemophiliaView";

export const metadata: Metadata = {
  title: "About Hemophilia",
  description: "What hemophilia is, its types and symptoms, and answers to common questions — in English, Urdu and Roman Urdu.",
};

export default function Page() {
  return <HemophiliaView />;
}
