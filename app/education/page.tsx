import type { Metadata } from "next";
import EducationView from "@/components/views/EducationView";

export const metadata: Metadata = {
  title: "Patient Education",
  description: "Safety and prevention guidance for people living with hemophilia.",
};

export default function Page() {
  return <EducationView />;
}
