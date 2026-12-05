# WINTERBEAR Storefront — Project Context

## Project Overview
Frontend-only e-commerce storefront demo for **WINTERBEAR** ("WINTERBEAR — K-pop merchandise, reimagined"), transforming the existing starter prototype and referencing the product catalogue from `https://winterbear.odoo.com/shop`.

- **Stack:** React 19, Vite 6, TypeScript 5.7, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7, Zustand v5, Framer Motion v12, Lucide React.
- **Design Palette:**
  - Warm white: `#F8F7F4`
  - Charcoal: `#292722`
  - Muted lavender: `#9380A7`
  - Soft lavender: `#E8E1EE`
- **Typography:** `DM Sans` (UI, body, labels, product meta) & `Playfair Display` (editorial display headings & italic accents).

---

## Commands Needed to Run the Project
```bash
npm install
npm run dev       # Start Vite dev server
npm run build     # Type-check (tsc -b) + production bundle
npm run preview   # Preview production build
```

---

## Phase Progress Log

### Phase 1 — Audit (Completed)
- **Completed:**
  - Audited directory tree, `package.json`, `tsconfig*.json`, `vite.config.ts`, `index.html`, `src/App.tsx`, `src/index.css`, and `README.md`.
  - Audited all 59 `.webp` files in `public/assets/` by SHA-256 hash, pixel dimensions, format/alpha channel, and direct visual inspection.
  - Cross-referenced all 23 listings from `https://winterbear.odoo.com/shop` for exact names, category structure, variant attributes, descriptions, and image filenames.
  - Identified that `public/assets/hero/winterbear.webp` (160×100, opaque white background) is the actual Winterbear brand logo from Odoo, while starter placeholder paths (`desktop-hero.webp`, `campaign-01.webp`, `categories/*.webp`, `WB00*`) do not exist on disk.
  - Produced `ASSET_MAPPING_REPORT.md` documenting 11 verified active products (4 categories: `Lightsticks`, `Apparel`, `Accessories`, `Gifts & Collectibles`), duplicate/resized asset handling, 1 flagged mismatched image (`11.45.26 AM (1).webp`), and 12 excluded listings missing local images or marked as drafts.
  - Installed `node_modules` via `npm install`.
- **Files Created / Modified:**
  - `ASSET_MAPPING_REPORT.md`
  - `PROJECT_CONTEXT.md`
- **Asset Mapping Decisions:**
  - Only the 11 products with verified, visually confirmed local images are active in the storefront catalogue.
  - `Albums & Photocards` category is withheld on the live storefront because `Bangtan Arirang Photocard Limited Edition` (#21) has no local assets; only the 4 catalogue-backed categories are displayed.
  - Prices display `₹ —` as the primary client placeholder (`README.md`), paired with transparent unapproved Odoo reference estimates (`Ref. $XX.XX`) strictly to power deterministic client-side price sorting, price-range filtering, and demo cart totals without inventing selling prices.
  - Zero business contact details or unverified social URLs will be fabricated; Footer uses explicit placeholders.
- **Current Implementation Status:** All 7 phases complete! Storefront demo is built, verified, and ready for client pricing/assets sign-off.
- **Known Issues:**
  - 12 Odoo listings lack local photographs in `public/assets/products/` (detailed in `ASSET_MAPPING_REPORT.md`).
  - `Jung-kook-Inspired GOLDEN Album Hoodie` `Blue` variant on Odoo lacks a local image (6 verified color images present locally).
  - Odoo storefront descriptions are empty across all 23 listings; product copy remains concise, factual, and grounded strictly in verified titles/visuals/dimensions without inventing specifications, stock numbers, discounts, ratings, or reviews.
  - Interactive live Chrome DevTools browser pass was blocked by Chrome remote debugging (`chrome://inspect/#remote-debugging` / `DevToolsActivePort`) not being enabled on the host system; verified instead via production `tsc -b && vite build`, React SSR rendering across all routes, Zustand store & `localStorage` persistence tests, and `dist/` asset checks.
- **Remaining Tasks:**
  - Client confirmation of approved INR selling prices (`₹ —` placeholders), official contact details, social URLs, and photography for the 12 excluded Odoo listings listed in `ASSET_MAPPING_REPORT.md`.
  - Optional manual interactive smoke test in a desktop/mobile browser (`npm run preview`).

### Phase 7 — QA (Completed)
- **Completed:**
  - Added route-level `React.lazy` + `<Suspense>` code-splitting in `src/App.tsx` (reducing main JS chunk under 500 kB).
  - Refined touch-device visibility on `ProductCard.tsx` action bar (`[@media(hover:hover)]`), scrollable modal container on `QuickViewDialog` (`src/index.css`), sort reset on `/shop` query sync (`Shop.tsx`), and `min-w-0` flex safety on newsletter input (`Home.tsx`).
  - Verified `npm run build` (`tsc -b && vite build`) passes cleanly with 0 TypeScript or Vite errors.
  - Executed automated storefront verification suite (`verify_storefront.ts` via `esbuild` + `node`) confirming catalogue integrity (11 products, 4 categories, 31 unique local assets), cart/wishlist/demo-order Zustand persistence, SSR rendering & landmarks across all 7 routes, and presence of all 31 built image assets in `dist/`.
- **Files Created / Modified:**
  - `src/App.tsx`, `src/index.css`, `src/components/product/ProductCard.tsx`, `src/pages/Shop.tsx`, `src/pages/Home.tsx`, `PROJECT_CONTEXT.md`

### Phase 6 — Checkout (Completed)
- **Completed:**
  - Built `src/pages/Checkout.tsx` with accessible, interaction-timed validation (`blur` + `submit` focus routing), proper `autocomplete`/`inputmode`/`enterkeyhint` tokens, `<textarea>` street address, live demo order summary, and unmistakable demonstration-only notices.
  - Built `src/pages/OrderConfirmation.tsx` rendering the persisted demo order reference (`WB-DEMO-...`), customer details, item snapshots, and explicit simulation notice.
  - Verified clean build (`npm run build`).
- **Files Created / Modified:**
  - `src/pages/Checkout.tsx`, `src/pages/OrderConfirmation.tsx`

### Phase 5 — Cart & Wishlist (Completed)
- **Completed:**
  - Implemented `src/pages/Wishlist.tsx` reading/updating persisted Zustand `winterbear-wishlist-v1` state with Add to Bag, Add All to Bag, Remove item, Clear Wishlist, and empty state.
  - Implemented `src/pages/Cart.tsx` reading/updating persisted Zustand `winterbear-cart-v1` state with variant-aware thumbnails, quantity stepper (>= 1), item removal, clear bag, live reference subtotals & totals alongside `₹ —`, Continue Shopping, and Proceed to Demo Checkout.
  - Verified clean build (`npm run build`).
- **Files Created / Modified:**
  - `src/pages/Wishlist.tsx`, `src/pages/Cart.tsx`

### Phase 4 — Shopping Experience (Completed)
- **Completed:**
  - Built `src/pages/Shop.tsx` with working category filter, live keyword search, featured-only filter, reference price range inputs + preset brackets, price & name sorting, URL search param sync, clear-all-filters reset, empty-results state, desktop filter sidebar, and mobile/tablet native `<dialog>` filter drawer.
  - Built `src/pages/ProductDetails.tsx` with interactive gallery thumbnail switcher, verified colour/size variant selection (syncing colour images dynamically), quantity stepper (>= 1), add-to-bag with selected configuration, wishlist toggle, verified dimensions note, and related products grid.
  - Verified clean build (`npm run build`).
- **Files Created / Modified:**
  - `src/pages/Shop.tsx`, `src/pages/ProductDetails.tsx`

### Phase 3 — Homepage (Completed)
- **Completed:**
  - Implemented `src/pages/Home.tsx` covering Announcement Bar, Sticky Navbar, Editorial Hero (using verified local `BTS Light Box` & `Bomb Mini Light Stick` photography), Editorial Introduction (`#story`), Category Tiles (`#collections` displaying the 4 catalogue-backed categories with live product counts), Featured Products 4-column grid, Soft-Lavender Campaign Banner, and validated Newsletter form (with `:user-invalid`, `aria-invalid`, error message, and explicit frontend-only demo confirmation notice).
  - Verified build passes cleanly (`npm run build`).
- **Files Created / Modified:**
  - `src/pages/Home.tsx`

### Phase 2 — Design Foundation (Completed)
- **Completed:**
  - Configured Google Fonts (`DM Sans` + `Playfair Display`) via `<link rel="preconnect">` in `index.html` and mapped Winterbear color tokens (`#F8F7F4`, `#292722`, `#9380A7`, `#E8E1EE`) in `src/index.css`.
  - Built accessible utility styles (`.visually-hidden`, `.skip-link`, `:focus-visible`, `<dialog>` scroll-containment & drawer/modal layouts, `:user-invalid` form field rules, and reduced-motion safeguards).
  - Created centralized TypeScript interfaces (`src/types/store.ts`), URL/key format helpers (`src/utils/format.ts`), editable storefront config (`src/data/siteConfig.ts`), and centralized catalogue (`src/data/products.ts`) covering all 11 photo-verified products and 4 supported categories.
  - Added persisted Zustand stores (`src/store/cartStore.ts`, `src/store/wishlistStore.ts`) and UI state (`src/store/uiStore.ts`).
  - Built reusable components (`Button`, `LinkButton`, `SmartImage`, `PageMeta`, `EmptyState`, `AnnouncementBar`, `Navbar` with desktop category dropdown, `<search>` bar, and `<dialog>` mobile drawer, `Footer`, `ProductCard`, `QuickViewDialog`, `SiteLayout`).
  - Verified clean TypeScript + Vite build (`npm run build` passed).
- **Files Created / Modified:**
  - `index.html`, `src/index.css`, `src/main.tsx`, `src/App.tsx`
  - `src/types/store.ts`, `src/utils/format.ts`, `src/data/siteConfig.ts`, `src/data/products.ts`
  - `src/store/cartStore.ts`, `src/store/wishlistStore.ts`, `src/store/uiStore.ts`
  - `src/components/common/{Button,SmartImage,PageMeta,EmptyState}.tsx`
  - `src/components/navigation/{AnnouncementBar,Navbar}.tsx`
  - `src/components/layout/{Footer,SiteLayout}.tsx`
  - `src/components/product/{ProductCard,QuickViewDialog}.tsx`
  - Route shells in `src/pages/*.tsx`
