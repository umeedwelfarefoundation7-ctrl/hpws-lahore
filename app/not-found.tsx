import Link from "next/link";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section>
      <div className="mx-auto max-w-md text-center">
        <p className="text-6xl font-bold text-crimson">404</p>
        <h1 className="mt-4 text-2xl font-bold text-body">Page not found</h1>
        <p className="mt-2 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-6">
          <Button href="/">Back to home</Button>
        </div>
      </div>
    </Section>
  );
}
