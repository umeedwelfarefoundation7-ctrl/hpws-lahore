"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import homeData from "@/data/content/home.json";
import { pick, type Localized } from "@/lib/i18n";
import { useLang } from "./LanguageProvider";
import { useT } from "./useT";
import { useDonation } from "./DonationContext";
import Button from "./ui/Button";

interface Slide {
  image: string;
  headline: Localized;
  sub: Localized;
}

const slides = homeData.slides as Slide[];

export default function HomeHero() {
  const { lang, dir } = useLang();
  const t = useT();
  const { open } = useDonation();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      6500,
    );
    return () => clearInterval(timer);
  }, [paused]);

  const slide = slides[index];

  return (
    <section
      dir={dir}
      className="relative h-[78vh] min-h-[32rem] w-full overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background images (crossfade) */}
      <AnimatePresence mode="sync">
        <m.div
          key={index}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            unoptimized
            src={slide.image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </m.div>
      </AnimatePresence>

      {/* Overlay gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />

      {/* Overlaid text */}
      <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-4 text-center">
        <m.h1
          key={`h-${index}-${lang}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-md sm:text-5xl"
        >
          {pick(slide.headline, lang)}
        </m.h1>
        <m.p
          key={`s-${index}-${lang}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 max-w-2xl text-base text-white/90 drop-shadow sm:text-lg"
        >
          {pick(slide.sub, lang)}
        </m.p>
        <m.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button href="/registration" size="lg">
            {t("btn_get_support")}{" "}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="!bg-white/15 !text-white !border-white/30 border backdrop-blur"
            onClick={() => open("general")}
          >
            {t("btn_donate_now")}
          </Button>
        </m.div>
      </div>

      {/* Controls */}
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute start-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-charcoal shadow hover:bg-white"
      >
        <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute end-3 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-charcoal shadow hover:bg-white"
      >
        <ChevronRight className="h-5 w-5 rtl:rotate-180" />
      </button>
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-7 bg-white"
                : "w-2.5 bg-white/60 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
