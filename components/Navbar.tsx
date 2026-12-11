"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/data/site";
import type { UIKey } from "@/data/ui";
import { useDonation } from "./DonationContext";
import { useT } from "./useT";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Button from "./ui/Button";
import Container from "./ui/Container";
import Image from "next/image";

interface NavItem {
  href: string;
  key: UIKey;
  children?: { href: string; key: UIKey }[];
}

const NAV: NavItem[] = [
  { href: "/", key: "nav_home" },
  {
    href: "/about",
    key: "nav_about",
  },
  { href: "/hemophilia", key: "nav_hemophilia" },
  {
    href: "/emergency",
    key: "nav_services",
    children: [
      { href: "/emergency", key: "nav_emergency" },
      { href: "/registration", key: "nav_registration" },
      { href: "/physiotherapy", key: "nav_physiotherapy" },
      { href: "/education", key: "nav_education" },
    ],
  },
  { href: "/stories", key: "nav_stories" },
  { href: "/partners", key: "nav_partners" },
  { href: "/contact", key: "nav_contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const pathname = usePathname();
  const { open } = useDonation();
  const t = useT();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-app bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <Container>
        <nav
          className="flex h-18 items-center justify-between gap-3"
          aria-label="Primary"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg px-2 py-1 font-bold text-body transition dark:border dark:border-white/35 dark:bg-white/75 dark:backdrop-blur-md dark:shadow-sm"
          >
            <Image
              src="/logo.png"
              alt="Logo"
              width={150}
              height={150}
              className="h-14 w-auto object-contain"
              unoptimized={true}
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {NAV.map((item) =>
              item.children ? (
                <li key={item.key} className="relative group">
                  <button
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition",
                      isActive(item.href)
                        ? "bg-coral text-crimson-700"
                        : "text-body hover:bg-surface-2",
                    )}
                  >
                    {t(item.key)}
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <ul className="invisible absolute start-0 top-full z-50 min-w-52 rounded-xl border border-app bg-surface p-1.5 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className="block rounded-lg px-3 py-2 text-sm text-body hover:bg-surface-2"
                        >
                          {t(c.key)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3 py-2 text-sm font-medium transition",
                      isActive(item.href)
                        ? "bg-coral text-crimson-700"
                        : "text-body hover:bg-surface-2",
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden md:inline-flex" />
            <ThemeToggle />
            <Button
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => open("general")}
            >
              <Heart className="h-4 w-4" aria-hidden="true" /> {t("btn_donate")}
            </Button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-app bg-surface text-body xl:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-app bg-surface xl:hidden">
          <Container className="py-4">
            <div className="mb-3 flex justify-center">
              <LanguageSwitcher />
            </div>
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.key}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() =>
                          setOpenGroup((g) =>
                            g === item.key ? null : item.key,
                          )
                        }
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-body hover:bg-surface-2"
                      >
                        {t(item.key)}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition",
                            openGroup === item.key && "rotate-180",
                          )}
                        />
                      </button>
                      {openGroup === item.key && (
                        <ul className="ms-3 border-s border-app ps-2">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-lg px-3 py-2 text-sm text-body hover:bg-surface-2"
                              >
                                {t(c.key)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block rounded-lg px-3 py-2.5 text-sm font-medium transition",
                        isActive(item.href)
                          ? "bg-coral text-crimson-700"
                          : "text-body hover:bg-surface-2",
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <Button
              className="mt-4 w-full"
              onClick={() => {
                setMobileOpen(false);
                open("general");
              }}
            >
              <Heart className="h-4 w-4" aria-hidden="true" /> {t("btn_donate")}
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
