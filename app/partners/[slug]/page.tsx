import type { Metadata } from "next";
import partnersData from "@/data/content/partners.json";
import type { Partner } from "@/lib/types";
import PartnerDetailView from "@/components/views/PartnerDetailView";

export function generateStaticParams() {
  return (partnersData as Partner[]).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const partner = (partnersData as Partner[]).find((p) => p.slug === slug);
  return { title: partner ? partner.name : "Partner" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PartnerDetailView slug={slug} />;
}
