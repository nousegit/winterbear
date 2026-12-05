# WINTERBEAR frontend starter

Premium editorial-inspired storefront prototype. This is frontend-only: no live payment, order processing, inventory, or customer database.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Add client-approved assets

Place assets under `public/assets/` using these exact paths:

```text
brand/logo.svg
hero/desktop-hero.webp
hero/campaign-01.webp
categories/albums.webp
categories/lightsticks.webp
categories/apparel.webp
categories/accessories.webp
products/WB001-army-lightstick/main.webp
products/WB002-mini-lightstick/main.webp
products/WB003-golden-hoodie/main.webp
products/WB004-advent-calendar/main.webp
```

The starter displays graceful branded placeholders when images are not present. Replace the text wordmark in `src/App.tsx` with the approved logo once supplied.

## Notes

- Product prices are intentionally shown as `₹ —` until the client confirms the correct currency and selling prices.
- Sample product names are for layout demonstration and should be checked against the client's approved catalogue.
- Product image reuse requires client authorization.
