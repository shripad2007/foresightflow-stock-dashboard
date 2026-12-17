# ForesightFlow — Stock Decisions Dashboard

A responsive React (Vite + Tailwind CSS) dashboard built for the Frontend Developer Intern technical test. It helps a fashion retailer review weekly stock cover across three stores (Store A, Store B, Store C) and decide which designs to transfer.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Component Structure

- `public/stock_dashboard.json` — Local sample dataset loaded via `fetch`.
- `src/utils/formatters.js` — Indian currency/number formatting (`L`, `Cr`, `en-IN` grouping), cover status logic, fixed store colors, and Excel-compatible UTF-8 BOM CSV export.
- `src/components/FilterBar.jsx` — Product group, Store, and Confidence filters with `"Clear filters"`.
- `src/components/KpiCards.jsx` — Three KPI cards with formatted values, red/green deltas, and notes.
- `src/components/WeeksOfCoverChart.jsx` — Row-per-product-group cover chart with healthy grey range bands, store dots, store filter highlight/fade, legend, and hover/tap tooltip.
- `src/components/StoreSharesChart.jsx` — Side-by-side horizontal stock share and sales share bars per store.
- `src/components/TransfersTable.jsx` — Sortable (`Units`, `Cost value`), paginated (`10` rows + `Show more`) table with coloured confidence pills and full filtered CSV export.
- `src/components/LockedPanel.jsx` — Paid `"Price-cut suggestions"` panel controlled by `isPaid` with unlock confirmation modal.
- `src/App.jsx` — Data fetching (with loading/error states), URL query-param filter sync, keyboard-accessible tabs, and responsive layout.

## Libraries Chosen & Why

- **React 18 + Vite**: Fast local dev server, clean component model, minimal bundle overhead.
- **Tailwind CSS**: Rapid, consistent responsive styling down to `375px` mobile widths with accessible focus-visible outlines.
- **lucide-react**: Clean, lightweight icons for alerts, locks, sorting, and CSV export.
- **Custom HTML/CSS/SVG Charts**: Kept zero extra chart-bundle bloat while giving exact control over healthy range bands, dot fading, accessibility labels, and mobile scrolling.

## What I Would Improve With More Time

- Add unit/integration tests (Vitest + React Testing Library) for filter combinations, URL persistence, sorting, and CSV output.
- Convert the transfers table to stacked cards below `640px` for an even cleaner phone experience.
- Persist unlocked `isPaid` state in `localStorage` and wire real backend endpoints for the `Price`, `Suppliers`, and `Exports` tabs.
