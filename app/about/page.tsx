import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Hemophilia Patients Welfare Society (HPWS) — our mission, vision and commitment.",
};

export default function Page() {
  return <AboutView />;
}
