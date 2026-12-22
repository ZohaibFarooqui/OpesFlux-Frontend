"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { LayoutGrid, MonitorSmartphone, Globe, PoundSterling } from "lucide-react";

// Restored 22/12/2026: the "by the numbers" design and count-up from before cc1d454,
// with TRUE figures only (the old ones were invented). Sources: the app's own code.
// - 6 departments: the app's navigation groups (frontend AppLayout)
//   (Sales, Stock, Purchasing, Finance, HR, Production).
// - 50+ screens: 52 navigation items in the same file.
// - 4 countries: backend/app/services/payroll/countries (UK, Pakistan, Japan, US).
// - £19: Starter plan price on /pricing.
const stats = [
  {
    icon: LayoutGrid,
    value: 6,
    label: "areas of the business, one app",
    sub: "sales, stock, purchasing, finance, HR and production",
  },
  {
    icon: MonitorSmartphone,
    value: 50,
    suffix: "+",
    label: "screens, one login",
    sub: "from the till to purchase orders, VAT and payroll runs",
  },
  {
    icon: Globe,
    value: 4,
    label: "countries' payroll rules",
    sub: "UK, Pakistan, Japan and the US, set per company",
  },
  {
    icon: PoundSterling,
    value: 19,
    prefix: "£",
    label: "a month to start",
    sub: "Starter plan, prices published, free 7-day trial after a demo",
  },
];

function Counter({ target, prefix = "", suffix = "", animate = true }: { target: number; prefix?: string; suffix?: string; animate?: boolean }) {
  // Start at the true figure so the server HTML, screenshots and no-JS visitors never see a wrong number.
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !animate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      return;
    }
    setCount(0);
    const isDecimal = target % 1 !== 0;
    const duration = 1400;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, animate]);

  const isDecimal = target % 1 !== 0;
  const display = isDecimal ? count.toFixed(1) : count;

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-xs font-semibold uppercase tracking-widest text-(--color-cyan-ink) mb-10"
        >
          OpesFlux by the numbers
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, prefix, suffix, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative rounded-2xl border border-(--color-border) bg-(--color-cream) p-6 overflow-hidden hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(0,194,255,0.18)] transition-all duration-300"
            >
              <div
                className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(circle, rgba(0,194,255,0.15) 0%, transparent 70%)" }}
                aria-hidden="true"
              />
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "linear-gradient(135deg, #1E6AB5, #00C2FF)" }}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-(--color-deep-blue) mb-1 tabular-nums">
                <Counter target={value} prefix={prefix} suffix={suffix} animate={!prefix} />
              </div>
              <div className="text-sm font-semibold text-(--color-deep-blue) mb-1">{label}</div>
              <div className="text-xs text-(--color-muted) leading-relaxed">{sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
