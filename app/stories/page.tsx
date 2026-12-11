import type { Metadata } from "next";
import StoriesView from "@/components/views/StoriesView";

export const metadata: Metadata = {
  title: "Inspirational Stories",
  description: "Inspirational stories of patients we support — published only with documented consent.",
};

export default function Page() {
  return <StoriesView />;
}
