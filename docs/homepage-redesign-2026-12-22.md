# Homepage redesign: product showcase and restored counters (22/12/2026)

Branch: `feat/homepage-product-showcase`. Not deployed: merge to `main` only after review.

## What changed, and why

| Change | Why |
|---|---|
| **New "See it at work" section** straight under the hero (`ProductShowcase.tsx`) | Visitors could not see the product without booking a demo. Competitor review (Statii, Katana, Cin7, Rillet) showed the product first, with a poster-style video and tabbed real screens. |
| Laptop frame playing a **silent 21-second animated overview** on loop | Gives movement and context in the first scroll. It is muted, `preload="none"`, ~1 MB (WebM and MP4), and paused for people who ask for reduced motion. |
| **"Watch the 4-minute walkthrough"** button loads the Loom player only when clicked | No Loom script or iframe loads before the visitor asks for it, so nothing slows the page. A text link opens it on Loom as a fallback. |
| **Tabs of real screens**: Till, Stock, Sales orders, Invoices | Each tab has one real screenshot in a browser frame, a headline and three short points. Arrow keys, Home and End work (ARIA tabs). On phones the tabs become a swipeable row. No auto-rotation. Clicking a screen opens it full size. |
| **Hero counter restored** (`DashboardMockup.tsx`, from before commit `2eb21ad`) | At the owner's request. It is the same design and count-up, now labelled **"sample data"** in its title bar. It is still for reduced-motion visitors. Its badge now reads "VAT on every line", not "VAT Ready", so it can't be read as a Making Tax Digital filing claim. |
| **"OpesFlux by the numbers" restored** (`StatsSection.tsx`, from before commit `cc1d454`) | Same design and count-up animation, at the owner's request, **with true figures only**. The old figures (100+ countries, $2M+ processed, 12 hours saved, 99.9% uptime SLA) were invented, and they stay removed. |
| Hero second button is now **"Watch the product tour"** (scrolls to the showcase) | The price is already in the hero's trust points, and the tour is the more useful next step. |
| **New social preview image** (`src/app/opengraph-image.png`, `twitter-image.png`) with descriptive alt text | The old one cut off its text ("businesses worldw…") and said "Global ERP". The new one shows the UK positioning, the £19 price and a real screen. |
| Small-heading colour in the stats section changed to `--color-cyan-ink` | The brand cyan on white fails WCAG contrast for small text. The ink shade is 5.9:1. |

## Where the counter figures come from

- **6 areas of the business** (shown as "areas of the business, one app"): the app's navigation groups are Sales, Stock, Purchasing, Finance, HR and Production.
- **50+ screens**: the app's navigation has 52 items.
- **4 countries' payroll rules**: the payroll engine has UK, Pakistan, Japan and US rule sets.
- **£19 a month**: the Starter plan on /pricing.

If any of these changes, update `StatsSection.tsx`.

## Assets used

- `public/media/opesflux-overview.mp4` / `.webm` and `-poster.jpg`: re-encoded from the local `brag.mp4` (1920×1080, 21.5 s), silent, 1280 wide. The original stays untouched. **This is an animation with sample data ("Northfield Trading Ltd"), not a screen recording**, and the caption says so.
- Loom walkthrough `5085c59e70de409590e95524dae37fbe`: "OpesFlux — Your WorkFlow Companion", 4 min 8 s, embeddable (checked through Loom's public oEmbed). The Loom share page showed a "running slower than usual" error to automated tools, so **its contents were not reviewed frame by frame**. Watch it before merging, to confirm it is the one to show.
- Real app screenshots in `public/features/` (captured May 2026, "Demo Café" data): till, stock, sales order, invoices (the clean crop without the personal test name or admin login).

Nothing was AI-generated. There are no fake screenshots, customers, logos or reviews.

## Phone mock-ups: not added

OpesFlux runs in the browser and its screens are desktop layouts. A phone frame around them would imply a mobile app that doesn't exist, so the showcase uses a laptop frame and a browser frame only.

## Still to do

1. **New screenshots from a wholesale demo company.** The current ones are a café, show many "Out of stock" items, and the sales order shows a US-format date (the browser's date picker). A realistic "Demo Wholesale Ltd" would fix all three and suit the wholesale audience. It needs a demo company created in the live app.
2. A short screen-recorded tour (60–90 seconds) of the real app could replace the animation, or sit beside it.
3. Watch the Loom video and confirm its content, or swap in a newer one.
4. The project has no ESLint configuration. TypeScript checks run as part of `next build`.

## Checks run

- `node scripts/check-claims.mjs`: no problems (96 files).
- `pnpm build`: passed.
- Browser checks (headless Chrome) at 1440, 1280, 768, 390 and 375 px wide:
  - no horizontal overflow;
  - "Watch the product tour" scrolls to the showcase;
  - the preview video plays, and stays paused when the visitor asks for reduced motion;
  - arrow keys and clicks switch the tabs;
  - the Loom iframe loads only after the click;
  - the counters end on 6, 50+, 4 and £19.
