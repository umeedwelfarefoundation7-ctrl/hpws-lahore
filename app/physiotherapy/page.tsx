import type { Metadata } from "next";
import PhysiotherapyView from "@/components/views/PhysiotherapyView";

export const metadata: Metadata = {
  title: "Physiotherapy",
  description: "Why physiotherapy matters in hemophilia care, its benefits, and how to protect joints.",
};

export default function Page() {
  return <PhysiotherapyView />;
}
