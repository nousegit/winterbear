# Winterbear Asset Mapping & Catalogue Audit Report

**Audit Date:** 2026-12-05  
**Reference Storefront:** https://winterbear.odoo.com/shop  
**Workspace Assets Inspected:** `/public/assets/` (59 `.webp` files total across `hero/` and `products/`)

---

## 1. Brand, Hero & Category Directory Audit

| Expected Path (Starter `README.txt` / `App.tsx`) | Actual State in `/public/assets/` | Resolution / Action |
|---|---|---|
| `public/assets/brand/logo.svg` | Missing (`README.txt` only) | **Found actual logo at `public/assets/hero/winterbear.webp`** (160×100 px, sha256 `af8866947dee`, verified byte-for-byte match with `winterbear.odoo.com/web/image/website/1/logo/winterbear`). Used directly in Header & Footer with crisp framing. |
| `public/assets/hero/desktop-hero.webp` | Missing | Replaced starter's broken path with curated high-res local campaign photography from `public/assets/products/` (e.g., `WhatsApp Image 2025-11-28 at 11.28.41 AM.webp` 1280×1280 & `BTS _We are Bulletproof_ Inspired Light Box.webp` 1500×1500). |
| `public/assets/hero/campaign-01.webp` | Missing | Mapped to `BTS _We are Bulletproof_ Inspired Light Box.webp` (1500×1500 atmospheric light box shot). |
| `public/assets/categories/*.webp` | Missing (`README.txt` only) | Mapped each active category tile (`Lightsticks`, `Apparel`, `Accessories`, `Gifts & Collectibles`) to verified, representative local product imagery. |

---

## 2. Active Storefront Products (11 Confidently Matched Products)

Only listings with authentic, visually verified local photography in `/public/assets/products/` are active on the storefront. Variants are restricted strictly to options verified on `winterbear.odoo.com`.

| # | Odoo Ref # | Product Name | Category | Verified Local Main Image | Verified Local Gallery Images | Duplicate / Resized Files in Folder (Unused Copies Preserved) | Verified Variants | Reference Odoo USD (Unapproved) |
|---|---|---|---|---|---|---|---|---|
| 1 | #2 | **Bomb Mini BTS Light Stick** | Lightsticks | `WhatsApp Image 2025-11-28 at 11.28.41 AM (1).webp` (1280×1280) | `11.28.41 AM (1).webp`, `11.28.41 AM.webp` (1280×1280), `11.28.39 AM (1).webp` (1280×1280) | `11.28.41 AM (1) (1).webp` (1024px), `11.28.41 AM (2).webp` (1024px), `11.28.39 AM (1) (1).webp` (1024px) | Size: `small`, `big` | $18.17 |
| 2 | #3 | **Advent Calendar BTS Christmas Edition** | Gifts & Collectibles | `WhatsApp Image 2025-11-28 at 11.12.38 AM.webp` (768×768) | `11.12.38 AM.webp` | `11.12.38 AM (1).webp` (exact SHA-256 duplicate) | None | $34.08 |
| 3 | #4 | **Jung-kook-Inspired GOLDEN Album Hoodie** | Apparel | `WhatsApp Image 2025-11-30 at 10.07.57 AM.webp` (990×990, Black) | `10.07.57 AM.webp` (Black), `10.07.56 AM.webp` (White), `10.07.59 AM.webp` (Light Gray), `10.07.58 AM (1).webp` (Baby Pink), `10.07.57 AM (1).webp` (Forest Green), `10.07.58 AM.webp` (Red) | `10.07.56 AM (1).webp`, `10.07.57 AM (2).webp`, `10.07.57 AM (1) (1).webp`, `10.07.58 AM (2).webp`, `10.07.58 AM (1) (1).webp`, `10.07.59 AM (1).webp` (exact SHA-256 duplicates) | Size: `XS`, `S`, `M`, `L`, `XL`, `XXL`, `XXXL`; Color (with local photo): `Black`, `White`, `Light Gray`, `Baby Pink`, `Forest Green`, `Red` *(Note: `Blue` listed on Odoo lacks a local file)* | $39.76 |
| 4 | #6 | **Official Style BTS Group Name T-Shirt \| Jin Suga J-Hope RM Jimin V Jungkook** | Apparel | `Official Style BTS Group Name T-Shirt _ Jin Suga J-Hope RM Jimin V Jungkook (XXL).webp` (1000×1134) | Above (Purple print) + `WhatsApp Image 2025-11-30 at 12.20.23 PM.webp` (1200×1361, Pink print) | `... (XXL) (1).webp` (902×1024), `12.20.23 PM (1).webp` (902×1023) | Size: `XS`, `S`, `M`, `L`, `XL`, `XXL`, `XXXL` | $22.72 |
| 5 | #7 | **Official Style BTS Logo Hooded Sweatshirt \| Perfect ARMY Gift** | Apparel | `Official Style BTS Logo Hooded Sweatshirt _ Perfect ARMY Gift (XXL).webp` (1404×1600) | Front (`... (XXL).webp`) + Back (`WhatsApp Image 2025-11-30 at 1.11.42 PM.webp`, 950×1280) | `... (XXL) (1).webp` (898×1024), `1.11.42 PM (1).webp` (760×1024) | Size: `XS`, `S`, `M`, `L`, `XL`, `XXL`, `XXXL` | $17.03 |
| 6 | #8 | **AICA BTS Cotton Cap — Pink, Adjustable Straps** | Accessories | `AICA BTS Cotton Cap - Pink, Adjustable Straps _ BTS Korean Heart Gift.webp` (766×1024) | Single verified studio image | None | None | $1.02 |
| 7 | #9 | **ARMY BTS Exclusive Merch Box** | Gifts & Collectibles | `WhatsApp Image 2025-12-02 at 7.16.17 AM.webp` (990×925, Purple "BANGTAN / UNBOX YOUR IDOL" box) | `7.16.17 AM.webp`, `7.16.16 AM (1).webp` (BTS WORLD box), `7.19.18 AM.webp` (Love Yourself Tear set), `7.16.16 AM (2).webp` (Instax Mini 11 Butter) | `7.16.17 AM (1).webp`, `7.16.16 AM (1) (1).webp`, `7.16.16 AM (2) (1).webp`, `7.19.18 AM (1).webp` (exact SHA-256 duplicates) | None | $34.08 |
| 8 | #10 | **BTS Standing Action Figure (Pack of 7, Height 16cm)** | Gifts & Collectibles | `WhatsApp Image 2025-12-02 at 8.13.22 AM (1).webp` (1600×1592) | `8.13.22 AM (1).webp`, `8.13.22 AM (2).webp` (1600×1588), `8.13.23 AM.webp` (1600×1572) | `8.13.22 AM (1) (1).webp`, `8.13.22 AM (2) (1).webp`, `8.13.23 AM (1).webp` (1024px copies) | None | $11.35 |
| 9 | #12 | **Silver-Toned BTS Band Signature V Bracelet** | Accessories | `pic braslate 1.webp` (823×1097) | Single verified lifestyle image | `pic braslate 1 (1).webp` (768×1024 copy) | None | $5.67 |
| 10 | #13 | **BTS "We are Bulletproof" Inspired Light Box** | Gifts & Collectibles | `BTS _We are Bulletproof_ Inspired Light Box.webp` (1500×1500) | Single verified studio image | `BTS _We are Bulletproof_ Inspired Light Box (1).webp` (1024×1024), `bts 1 (1).webp` (exact SHA-256 duplicate) | None | $17.03 |
| 11 | #15 | **BTS Checked School Backpack — Pink Edition** | Accessories | `WhatsApp Image 2026-01-03 at 12.02.13 PM (2).webp` (1179×1155) | `12.02.13 PM (2).webp` (Details), `12.02.13 PM (1).webp` (Dimensions 42×30×23cm), `12.02.13 PM (3).webp` (Travel sleeve), `12.02.14 PM.webp` (Capacity), `12.02.14 PM (2).webp` (Lifestyle), `12.02.15 PM (1).webp` (Sizing) | `12.02.13 PM (2) (1).webp` (1024px), `12.02.14 PM (2) (1).webp` (1024px) | None | $10.22 |

---

## 3. Flagged Catalogue Items & Unmatched / Mismatched Assets (12 Excluded Listings)

These items exist on `winterbear.odoo.com/shop` but are **excluded from the live storefront** pending client confirmation and/or authentic local product photography.

| Odoo Ref # | Listing Title | Reason Flagged / Excluded | Details |
|---|---|---|---|
| #1 | **ARMY BOMB LIGHTSTICK** | Missing local assets | Odoo references `WhatsApp Image 2025-11-28 at 10.27.39 AM (1).webp` and `IMG_1571.webp`, plus a blank placeholder main image; none exist in `/public/assets/products/`. |
| #5 | **Jimin-Inspired Purple "You Never Walk Alone" Hoodie – BTS Edition** | **Mismatched local image & missing main photo** | The only local file linked on Odoo (`WhatsApp Image 2025-11-30 at 11.45.26 AM (1).webp` & `(1) (1).webp`, 962×951 PNG) shows Jungkook in a charcoal grey ARMYST zip hoodie, **not** the purple Jimin "You Never Walk Alone" hoodie. Both the file and listing are flagged rather than mismatched. |
| #11 | **BTS Printed Mug** | Missing local assets | No local mug image exists in `/public/assets/products/`. |
| #14 | **inspire TA BTS Poster (12 X 9 INCH)** | Missing local assets | No local poster image exists in `/public/assets/products/`. |
| #16 | **PALAY Teens School Backpack (Black, 35L)** | Missing local assets | Odoo references `2026-01-03 at 12.16.06–08 PM` files; none exist locally. |
| #17 | **[BTS KIM Taehyung] Skincare Bundle** | Missing local assets | Odoo references `2026-01-04 at 6.38.12–13 AM` files; none exist locally. |
| #18 | **Woopme BTS Gift Kit (8 Product)** | Missing local assets | Odoo references `2026-01-04 at 6.59.01–03 AM` files; none exist locally. |
| #19 | **Korean KPop BTS Printed Women's & Girls Backpack** | Missing local assets | Odoo references `2026-01-04 at 7.02.15 AM` files; none exist locally. |
| #20 | **JUNGKOOK Korean KPop BTS Printed Women's & Girls Backpack** | Missing local assets | Odoo references `2026-01-04 at 7.02.18 AM` files; none exist locally. |
| #21 | **Bangtan Arirang Photocard Limited Edition** | Missing local assets | Odoo references `IMG_1589.webp`–`IMG_1598.webp`; none exist locally. (Also means `Albums & Photocards` category is omitted until assets arrive.) |
| #22 | **BTS** | Draft / test listing | Reference price $1.14, generic placeholder title `"BTS"`. |
| #23 | **jk** | Draft / test listing | Reference price $1.14, generic placeholder title `"jk"` with casual selfie. |

### Flagged Unassigned Local File
- `/public/assets/products/WhatsApp Image 2025-11-30 at 11.45.26 AM (1).webp` (and `(1) (1).webp`): Depicts Jungkook in a charcoal zip hoodie; mismatched on Odoo under product #5 and left unassigned per asset-integrity rules.
