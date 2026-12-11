import type { Metadata } from "next";
import storiesData from "@/data/content/stories.json";
import type { Story } from "@/lib/types";
import StoryDetailView from "@/components/views/StoryDetailView";

export function generateStaticParams() {
  return (storiesData as Story[]).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = (storiesData as Story[]).find((s) => s.slug === slug);
  return { title: story ? story.title.en : "Story" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <StoryDetailView slug={slug} />;
}
