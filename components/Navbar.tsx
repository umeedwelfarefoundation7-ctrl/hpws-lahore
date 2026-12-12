"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { UIKey } from "@/data/ui";
import { useDonation } from "./DonationContext";
import { useT } from "./useT";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import Button from "./ui/Button";
import Container from "./ui/Container";

interface NavItem {
  href: string;
  key: UIKey;
  children?: { href: string; key: UIKey }[];
}

const NAV: NavItem[] = [
  { href: "/", key: "nav_home" },
  { href: "/about", key: "nav_about" },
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

  const isItemActive = (item: NavItem) =>
    item.children
      ? item.children.some((c) => isActive(c.href))
      : isActive(item.href);

  const closeMenu = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };

  // Close menu on route change
  useEffect(() => {
    closeMenu();
  }, [pathname]);

  // Lock body scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close on Escape, and when resizing up to desktop layout (xl = 1280px)
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => mq.matches && closeMenu();
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-app bg-surface/90 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <Container>
        <nav
          className="flex h-16 items-center justify-between gap-2 sm:gap-3 md:h-[72px]"
          aria-label="Primary"
        >
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg px-1 py-1 font-bold text-body transition sm:px-2 dark:border dark:border-white/35 dark:bg-white/75 dark:shadow-sm dark:backdrop-blur-md"
          >
            <Image
              src="/logo.png"
              alt="Logo"
              width={150}
              height={150}
              className="h-10 w-auto object-contain sm:h-12 md:h-14"
              unoptimized
              priority
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden min-w-0 items-center gap-0 xl:flex 2xl:gap-0.5">
            {NAV.map((item) =>
              item.children ? (
                <li key={item.key} className="group relative">
                  <button
                    type="button"
                    aria-haspopup="true"
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition 2xl:px-3",
                      isItemActive(item)
                        ? "bg-coral text-crimson-700"
                        : "text-body hover:bg-surface-2",
                    )}
                  >
                    {t(item.key)}
                    <ChevronDown
                      className="h-4 w-4 transition group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                  </button>
                  <ul className="invisible absolute start-0 top-full z-50 min-w-52 rounded-xl border border-app bg-surface p-1.5 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          aria-current={isActive(c.href) ? "page" : undefined}
                          className={cn(
                            "block rounded-lg px-3 py-2 text-sm hover:bg-surface-2",
                            isActive(c.href)
                              ? "font-semibold text-crimson-700"
                              : "text-body",
                          )}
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
                      "whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition 2xl:px-3",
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

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="hidden md:flex">
              <LanguageSwitcher />
            </div>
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
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-app bg-surface text-body xl:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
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

      {/* Mobile / tablet menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-x-hidden overflow-y-auto overscroll-contain border-t border-app bg-surface md:max-h-[calc(100dvh-72px)] xl:hidden"
        >
          <Container className="pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            {/* Language switcher lives here below xl */}
            <div className="mb-3 flex max-w-full flex-wrap justify-center gap-2 border-b border-app pb-3">
              <LanguageSwitcher />
            </div>

            {/* Single column on phones, two columns on tablets */}
            <ul className="grid grid-cols-1 gap-1 md:grid-cols-2 md:gap-x-4">
              {NAV.map((item) => (
                <li
                  key={item.key}
                  className={cn(item.children && "md:col-span-2")}
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={openGroup === item.key}
                        onClick={() =>
                          setOpenGroup((g) =>
                            g === item.key ? null : item.key,
                          )
                        }
                        className={cn(
                          "flex min-h-11 w-full items-center justify-between gap-2 break-words text-start rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-surface-2",
                          isItemActive(item)
                            ? "bg-coral text-crimson-700"
                            : "text-body",
                        )}
                      >
                        {t(item.key)}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition",
                            openGroup === item.key && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      {openGroup === item.key && (
                        <ul className="ms-3 mt-1 grid grid-cols-1 gap-1 border-s border-app ps-2 sm:grid-cols-2">
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                onClick={closeMenu}
                                aria-current={
                                  isActive(c.href) ? "page" : undefined
                                }
                                className={cn(
                                  "block min-h-11 break-words rounded-lg px-3 py-2.5 text-sm hover:bg-surface-2",
                                  isActive(c.href)
                                    ? "font-semibold text-crimson-700"
                                    : "text-body",
                                )}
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
                      onClick={closeMenu}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "block min-h-11 break-words rounded-lg px-3 py-2.5 text-sm font-medium transition",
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

            {/* Donate button is hidden in the top bar below sm */}
            <Button
              className="mt-4 w-full sm:hidden"
              onClick={() => {
                closeMenu();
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
