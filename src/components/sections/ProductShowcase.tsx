"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, ExternalLink, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCREENS, type Screen } from "@/components/visual/ProductScreens";

// "See it at work": the section straight under the hero (added 22/12/2026).
// 1. A laptop frame playing a silent 21-second animated overview (brag.mp4, re-encoded,
//    sample data) until the visitor chooses the 4-minute Loom walkthrough, which only
//    loads on click (no third-party script before interaction).
// 2. Tabs of REAL screenshots from the app, each with what it shows and why it matters.

const LOOM_ID = "5085c59e70de409590e95524dae37fbe";
const LOOM_EMBED = `https://www.loom.com/embed/${LOOM_ID}`;
const LOOM_SHARE = `https://www.loom.com/share/${LOOM_ID}`;

type Tab = { id: string; label: string; title: string; points: string[]; screen: Screen };

const TABS: Tab[] = [
  // Sales orders first: the till screenshot has an empty basket, so it is a weaker opener.
  {
    id: "orders",
    label: "Sales orders",
    title: "Take orders from trade customers properly",
    points: [
      "Customer PO number and payment terms on each order",
      "A VAT rate on every line, worked out for you",
      "Raise the VAT invoice from the order",
    ],
    screen: SCREENS.order,
  },
  {
    id: "stock",
    label: "Stock",
    title: "Know what is on the shelf, at every location",
    points: [
      "Stock per product and per location",
      "Low-stock and out-of-stock flags against reorder levels",
      "Transfers between sites, with the history kept",
    ],
    screen: SCREENS.stock,
  },
  {
    id: "invoices",
    label: "Invoices",
    title: "See who owes you, without a spreadsheet",
    points: [
      "Totals invoiced, outstanding and overdue at a glance",
      "Invoices numbered in sequence, year by year",
      "Mark them paid as the money comes in",
    ],
    screen: SCREENS.invoices,
  },
  {
    id: "till",
    label: "Till",
    title: "Ring up sales at the counter",
    points: [
      "Keeps selling if the internet drops, then syncs",
      "Cash, card or bank, with change worked out",
      "Every sale takes stock off straight away",
    ],
    screen: SCREENS.till,
  },
];

function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[980px]">
      <div className="rounded-t-[18px] bg-[#0B1220] p-[1.4%] pb-[1.8%] shadow-[0_40px_90px_-30px_rgba(10,37,64,0.55)] ring-1 ring-black/5">
        <div className="relative aspect-video overflow-hidden rounded-[6px] bg-[#050A1F]">{children}</div>
      </div>
      <div className="relative mx-[-2%] sm:mx-[-3%] lg:mx-[-4%] h-3 sm:h-4 rounded-b-[14px] bg-gradient-to-b from-[#D5DBE3] to-[#9AA4B1]" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-md bg-[#AEB7C3]" />
      </div>
    </div>
  );
}

function TourPlayer() {
  const [loom, setLoom] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // No moving preview for people who ask for reduced motion: they see the poster.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.removeAttribute("autoplay");
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, []);

  return (
    <div>
      <Laptop>
        {loom ? (
          <iframe
            src={LOOM_EMBED}
            title="OpesFlux walkthrough video (4 minutes)"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <>
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              poster="/media/opesflux-overview-poster.jpg"
              muted
              loop
              playsInline
              autoPlay
              preload="none"
              aria-label="Animated overview of OpesFlux with sample data: a till sale, stock counting down and payroll runs in pounds and yen"
            >
              <source src="/media/opesflux-overview.webm" type="video/webm" />
              <source src="/media/opesflux-overview.mp4" type="video/mp4" />
            </video>
            <button
              type="button"
              onClick={() => setLoom(true)}
              className="group absolute inset-0 flex items-end justify-start bg-gradient-to-t from-[#050A1F]/70 via-transparent to-transparent p-2.5 sm:p-6 text-left focus-visible:outline-none"
            >
              <span className="inline-flex items-center gap-3 rounded-full bg-white px-3 py-1.5 sm:px-5 sm:py-3 text-xs sm:text-base font-semibold text-(--color-deep-blue) shadow-lg ring-(--color-cyan-ink) transition group-hover:scale-[1.03] group-focus-visible:ring-4">
                <span className="flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-(--color-cyan-ink) text-white">
                  <Play className="h-4 w-4 translate-x-px" fill="currentColor" aria-hidden="true" />
                </span>
                Watch the 4-minute walkthrough
              </span>
            </button>
          </>
        )}
      </Laptop>
      <p className="mt-5 text-center text-xs text-(--color-muted)">
        {loom ? "Walkthrough hosted on Loom." : "The preview is a short animation with sample data. The walkthrough plays from Loom."}{" "}
        <a href={LOOM_SHARE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-(--color-deep-blue)">
          Open it on Loom
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}

function ScreenTabs() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = TABS[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = TABS.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-12 items-start">
      <div>
        <div
          role="tablist"
          aria-label="OpesFlux screens"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex gap-2 overflow-x-auto pb-1 -mx-6 px-6 snap-x lg:mx-0 lg:px-0 lg:flex-col lg:overflow-visible"
        >
          {TABS.map((t, i) => {
            const selected = i === active;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`screen-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`screen-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`snap-start shrink-0 rounded-full lg:rounded-xl border px-4 py-2 lg:px-5 lg:py-4 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--color-cyan-ink) ${
                  selected
                    ? "border-(--color-deep-blue) bg-(--color-deep-blue) text-white"
                    : "border-(--color-border) bg-white text-(--color-deep-blue) hover:border-(--color-cyan-ink)"
                }`}
              >
                {t.label}
                <span className={`hidden lg:block mt-1 text-xs font-normal ${selected ? "text-white/80" : "text-(--color-muted)"}`}>{t.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div id={`screen-panel-${tab.id}`} role="tabpanel" aria-labelledby={`screen-tab-${tab.id}`}>
        <div className="overflow-hidden rounded-2xl border border-(--color-border) bg-white shadow-[0_16px_48px_-16px_rgba(10,37,64,0.25)]">
          <div className="flex items-center gap-1.5 border-b border-(--color-border) bg-(--color-cream) px-4 py-2.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
            <span className="ml-3 truncate text-xs text-(--color-muted)">app.devsandvisuals.com</span>
          </div>
          <a href={tab.screen.src} target="_blank" rel="noopener noreferrer" className="block" aria-label={`Open the ${tab.label.toLowerCase()} screen full size`}>
            <Image
              key={tab.screen.src}
              src={tab.screen.src}
              alt={tab.screen.alt}
              width={tab.screen.width}
              height={tab.screen.height}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 100vw, 760px"
            />
          </a>
        </div>
        <h3 className="mt-6 text-xl font-semibold text-(--color-deep-blue)">{tab.title}</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {tab.points.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm text-(--color-text)">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-(--color-cyan-ink)" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  return (
    <section id="tour" className="scroll-mt-24 overflow-x-clip bg-(--color-cream) py-20 md:py-28 border-y border-(--color-border)">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-(--color-cyan-ink)">See it at work</p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-(--color-deep-blue)">
            A sale at the till, the stock count and the invoice, in one place
          </h2>
          <p className="mt-4 text-(--color-text) leading-[1.7]">
            Watch how a day runs in OpesFlux, then look at the actual screens your team would use.
          </p>
        </div>

        <TourPlayer />

        <div className="mt-20 md:mt-24">
          <h2 className="mb-8 text-2xl md:text-3xl font-semibold tracking-tight text-(--color-deep-blue)">The screens you would use every day</h2>
          <ScreenTabs />
          <p className="mt-6 text-center lg:text-left text-xs text-(--color-muted)">Real screens from the OpesFlux app, shown with demo data. Click a screen to see it full size.</p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/contact">Book a free demo</Link>
          </Button>
          <Button size="lg" variant="ghost" asChild>
            <Link href="/features">See every feature</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
