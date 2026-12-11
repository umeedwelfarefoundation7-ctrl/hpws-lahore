import type { Metadata } from "next";
import RegistrationView from "@/components/views/RegistrationView";

export const metadata: Metadata = {
  title: "Patient Registration",
  description: "How to register, documents to bring, and an appointment request form.",
};

export default function Page() {
  return <RegistrationView />;
}
