import Image from "next/image";

// Real screens from the OpesFlux app (demo data, captured May 2026).
// The site showed a drawn dashboard with invented figures before 22/12/2026.

export type Screen = { src: string; alt: string; width: number; height: number; label: string };

export const SCREENS = {
  till: { src: "/features/POS1.png", alt: "OpesFlux till: product grid with live stock and the basket", width: 1918, height: 928, label: "Till" },
  payment: { src: "/features/POS2.png", alt: "OpesFlux till payment screen working out change", width: 497, height: 575, label: "Taking payment" },
  stock: { src: "/features/Inventory.png", alt: "OpesFlux stock levels by product and location, with low-stock flags and reorder levels", width: 1896, height: 932, label: "Stock by location" },
  order: { src: "/features/SOD.png", alt: "OpesFlux sales order with customer PO number, payment terms and VAT per line", width: 1890, height: 937, label: "Sales order" },
  stockHero: { src: "/features/Inventory-hero.png", alt: "OpesFlux stock screen: the menu runs from the till and sales to stock, purchasing and finance, with low-stock and out-of-stock flags", width: 1240, height: 800, label: "Stock" },
  invoices: { src: "/features/Invoices-clean.png", alt: "OpesFlux invoices list with totals invoiced, outstanding and overdue", width: 1918, height: 631, label: "Invoices" },
} satisfies Record<string, Screen>;

const frame =
  "relative w-full rounded-2xl overflow-hidden border border-(--color-border) shadow-[0_8px_32px_-8px_rgba(10,37,64,0.18)] bg-white";

/** The stock screen with the till's payment screen over its corner: the homepage hero visual. */
export function HeroScreens({ priority = false }: { priority?: boolean }) {
  return (
    <figure className="w-full">
      <div className="flex flex-col gap-3">
        <div className={frame}>
          <Image src={SCREENS.stockHero.src} alt={SCREENS.stockHero.alt} width={SCREENS.stockHero.width} height={SCREENS.stockHero.height} className="w-full h-auto" sizes="(max-width: 1024px) 100vw, 520px" priority={priority} />
        </div>
        <div className="relative w-36 sm:w-44 self-end -mt-24 sm:-mt-28 mr-3 rounded-2xl overflow-hidden border border-(--color-border) shadow-[0_8px_32px_-8px_rgba(10,37,64,0.28)] bg-white">
          <Image src={SCREENS.payment.src} alt={SCREENS.payment.alt} width={SCREENS.payment.width} height={SCREENS.payment.height} className="w-full h-auto" sizes="176px" />
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-(--color-text)">OpesFlux stock and till screens, shown with demo data.</figcaption>
    </figure>
  );
}

/** A row of labelled screens with one caption. */
export function ScreenGallery({ screens, caption }: { screens: Screen[]; caption: string }) {
  return (
    <figure>
      <div className={`grid grid-cols-1 ${screens.length > 1 ? "md:grid-cols-2" : ""} gap-6`}>
        {screens.map((s) => (
          <div key={s.src}>
            <div className={frame}>
              <Image src={s.src} alt={s.alt} width={s.width} height={s.height} className="w-full h-auto" sizes="(max-width: 768px) 100vw, 480px" />
            </div>
            <p className="mt-2 text-sm font-medium text-(--color-deep-blue)">{s.label}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-xs text-(--color-text)">{caption}</figcaption>
    </figure>
  );
}
