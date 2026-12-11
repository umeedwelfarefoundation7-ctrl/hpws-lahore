import type { Metadata } from "next";
import PartnersView from "@/components/views/PartnersView";

export const metadata: Metadata = {
  title: "Partners",
  description: "Our partners: Save One Life, Chughtai Lab, and Novo Nordisk / NNHF.",
};

export default function Page() {
  return <PartnersView />;
}
