import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { ThemeProvider, themeInitScript } from "@/components/ThemeProvider";
import { LanguageProvider, langInitScript } from "@/components/LanguageProvider";
import { DonationProvider } from "@/components/DonationContext";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import DonationModal from "@/components/DonationModal";

export const metadata: Metadata = {
  title: {
    default: `${site.orgShortName} — ${site.tagline}`,
    template: `%s · ${site.orgShortName}`,
  },
  description: site.description,
  keywords: [
    "hemophilia",
    "Lahore",
    "patient support",
    "nonprofit",
    "Zakat",
    "donations",
  ],
  openGraph: {
    title: `${site.orgShortName} — ${site.orgFullName}`,
    description: site.description,
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies the stored theme + language/direction before paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <LanguageProvider>
          <MotionProvider>
          <DonationProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-crimson focus:px-4 focus:py-2 focus:text-white"
            >
              Skip to main content
            </a>
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <Chatbot />
            <DonationModal />
          </DonationProvider>
          </MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
