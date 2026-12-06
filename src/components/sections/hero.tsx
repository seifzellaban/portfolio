"use client";

import { useEffect, useState, useSyncExternalStore, type MouseEvent } from "react";
import Image from "next/image";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconDownload,
} from "@tabler/icons-react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { ResumeTrigger } from "@/components/resume-modal";
import HoloMosaic from "@/components/HoloMosaic";
import { site } from "@/lib/site";

function subscribeToThemeClass(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDarkTheme() {
  return document.documentElement.classList.contains("dark");
}

function getServerIsDarkTheme() {
  return true;
}

export default function Hero() {
  const [cairoTime, setCairoTime] = useState("");
  const { handleNav } = useSmoothScroll();
  const isDark = useSyncExternalStore(
    subscribeToThemeClass,
    getIsDarkTheme,
    getServerIsDarkTheme
  );

  useEffect(() => {
    const updateTime = () => {
      setCairoTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: site.timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    updateTime();
    const id = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const handleAnchorNav = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    handleNav(sectionId);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-background pt-6 pb-24 sm:pt-8 sm:pb-28 lg:pt-9 lg:pb-32"
    >
      {/* Interactive Pearl HoloMosaic background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -inset-3 blur-[3px]">
          <HoloMosaic
            color={isDark ? "#120f17" : "#f0f0f0"}
            metalColor={isDark ? "#e8ebf1" : "#9ea5b2"}
            lightMode={!isDark}
            spectrum="full"
            tileSize={1.2}
            gap={0.08}
            scatter={0.3}
            tilt={0.35}
            saturation={0.28}
            intensity={1.3}
            ripple={0.6}
            glitter={0.85}
            sheen={0.8}
            grain={0.08}
            speed={0.5}
            opacity={isDark ? 0.84 : 0.74}
            intro={true}
            mouseInteraction={true}
            flipOnClick={true}
          />
        </div>
        {/* Tonal framing: centered vertical balance on mobile, left-to-right split on desktop */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/92 via-background/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/88 via-background/68 via-45% to-transparent lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-background/95 via-background/80 via-48% to-transparent lg:block" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_88%_48%_at_50%_30%,var(--background)_0%,transparent_78%)] opacity-88 lg:bg-[radial-gradient(ellipse_56%_60%_at_28%_52%,var(--background)_0%,transparent_78%)] lg:opacity-92" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/65 to-transparent" />
      </div>

      {/* Top masthead anchored cleanly near top of viewport */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-foreground/20 pb-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground/90 [text-shadow:0_1px_12px_var(--background)] sm:tracking-[0.2em]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-medium text-foreground">@{site.handle}</span>
            <span aria-hidden className="text-foreground/35">
              /
            </span>
            <span>
              {site.location}
              {cairoTime ? (
                <span className="ml-1.5 font-medium tabular-nums text-foreground">
                  {cairoTime}
                </span>
              ) : null}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 font-medium text-foreground">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 rounded-full bg-primary"
            />
            <span>{site.availability}</span>
          </div>
        </div>
      </div>

      {/* Main 12-col split: text column and photo card share aligned top & bottom edges on desktop */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pt-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left: Site-native Chubbo typography, proof-backed copy, 3-tier CTA hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/90 [text-shadow:0_1px_12px_var(--background)]">
                <span>Full-Stack Engineer</span>
                <span aria-hidden className="text-foreground/40">
                  /
                </span>
                <span>Founder, Masons</span>
              </p>

              <h1 className="mt-4 select-none font-serif tracking-tight text-foreground [text-shadow:0_2px_24px_var(--background)] sm:mt-5">
                <span className="block text-[3.4rem] font-bold leading-[0.88] tracking-tighter sm:text-7xl md:text-8xl xl:text-[7.75rem]">
                  Seif
                </span>
                <span className="mt-0.5 block text-[3.4rem] font-light italic leading-[0.9] tracking-tight text-foreground/90 sm:text-7xl md:text-8xl xl:text-[7.75rem]">
                  Zakaria.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/90 sm:mt-7 sm:text-lg">
                I run{" "}
                <a
                  href="https://wearemasons.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground underline decoration-foreground/50 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  Masons
                </a>
                , a Cairo software studio with{" "}
                <span className="font-medium text-foreground">
                  20+ shipped builds
                </span>{" "}
                — engineering production web apps, internal systems, and AI
                products powering{" "}
                <span className="font-medium text-foreground">
                  10M+ EGP/mo
                </span>{" "}
                in client volume.
              </p>
            </div>

            {/* Filled -> Outlined glass -> Ghost CTA hierarchy */}
            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:mt-10">
              <a
                href="#projects"
                onClick={(event) => handleAnchorNav(event, "projects")}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-background shadow-sm transition-all duration-300 hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
              >
                View selected work
                <IconArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <div className="grid grid-cols-2 gap-2.5 sm:contents">
                <a
                  href="#contact"
                  onClick={(event) => handleAnchorNav(event, "contact")}
                  className="glassmorphic group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-foreground ring-1 ring-border/80 transition-all duration-300 hover:ring-foreground/45 dark:ring-white/20 dark:hover:ring-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-6 sm:tracking-[0.16em]"
                >
                  Email me
                  <IconArrowUpRight
                    size={14}
                    className="text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <ResumeTrigger className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border/50 bg-background/35 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-foreground/85 backdrop-blur-md transition-all duration-300 hover:border-border hover:bg-background/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:border-transparent sm:bg-transparent sm:px-4 sm:backdrop-blur-none sm:hover:bg-background/45 sm:tracking-[0.16em]">
                  <IconDownload size={14} />
                  Résumé
                </ResumeTrigger>
              </div>
            </div>
          </div>

          {/* Right: Glassmorphic editorial portrait frame (flipped horizontally so shirt text reads forward) */}
          <div className="lg:col-span-5">
            <figure className="glassmorphic group mx-auto max-w-md overflow-hidden rounded-2xl p-2.5 shadow-2xl shadow-black/15 ring-1 ring-border/70 dark:ring-white/15 dark:shadow-black/45 lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted lg:aspect-[4/5]">
                <Image
                  src="/seifmirror.webp"
                  alt="Seif Zakaria — Full-Stack Software Engineer and Founder of Masons in Cairo, Egypt"
                  fill
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="-scale-x-100 object-cover object-[50%_20%] brightness-[1.06] contrast-[1.04] transition-transform duration-700 ease-out group-hover:-scale-x-[1.02] group-hover:scale-y-[1.02]"
                  priority
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/25 via-transparent to-transparent ring-1 ring-inset ring-white/10"
                />
              </div>
              <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-background/55 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/85 backdrop-blur-sm sm:tracking-[0.18em]">
                <span className="font-medium text-foreground">
                  Founder, Masons
                </span>
                <span>CS &amp; Statistics · ASU</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom spacer for vertical rhythm above floating dock */}
      <div aria-hidden className="hidden lg:block" />
    </section>
  );
}
