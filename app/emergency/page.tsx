import type { Metadata } from "next";
import EmergencyView from "@/components/views/EmergencyView";

export const metadata: Metadata = {
  title: "Emergency Help",
  description: "What to do in a bleeding emergency, warning signs, and the HPWS helpline.",
};

export default function Page() {
  return <EmergencyView />;
}
