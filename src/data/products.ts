import type { CategoryTile, Product, ProductCategory } from "../types/store";

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. LIGHTSTICKS
  // =========================================================================
  {
    id: "WB-001",
    slug: "army-bomb-official-lightstick-ver-4",
    sku: "WB-LS-001",
    name: "BTS Official Light Stick Ver. 4 (ARMY BOMB)",
    category: "Lightsticks",
    shortDescription:
      "Full-size concert ARMY BOMB light stick with matte black grip, presentation box, dust pouch, strap, and 7 member photocards.",
    fullDescription:
      "Concert-ready BTS Official Light Stick Ver. 4 crafted with a clear crystal-inspired dome, embossed BTS emblem handle, Bluetooth sync indicator button, and collector packaging including drawstring storage bag, wrist strap, and 7-member photocard set.",
    mainImage: "/assets/products/army-bomb-ver4-main.png",
    galleryImages: [
      "/assets/products/army-bomb-ver4-main.png",
      "/assets/products/army-bomb-ver4-box.png",
      "/assets/products/army-bomb-ver4-inclusions.png",
    ],
    priceUsd: 44.99,
    compareAtPriceUsd: 52.0,
    variants: {
      sizeLabel: "Edition",
      sizes: [
        { label: "Medium (Standard)", priceUsd: 44.99, compareAtPriceUsd: 52.0 },
        { label: "Large (Deluxe Box)", priceUsd: 49.99, compareAtPriceUsd: 58.0 },
      ],
      colorLabel: "Finish",
      colors: [
        {
          label: "Matte Black",
          swatchHex: "#1F1E1C",
          image: "/assets/products/army-bomb-ver4-main.png",
        },
      ],
    },
    badge: "Bestseller",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 248,
    tags: ["Lightsticks", "ARMY Bomb", "BTS", "Concert"],
    dimensionsNote: "Height: 22.4 cm (8.8 in) · Includes 7 photocards & dust bag",
    specs: [
      { label: "Power", value: "3 × AAA batteries (not included)" },
      { label: "Lighting Modes", value: "Steady, Slow Blink, Fast Blink, Flash, Dimming" },
      { label: "In the Box", value: "Light Stick, Box, Drawstring Pouch, Strap, 7 Photocards" },
    ],
  },
  {
    id: "WB-002",
    slug: "bomb-mini-bts-light-stick",
    sku: "WB-LS-002",
    name: "Bomb Mini BTS Light Stick Keychain",
    category: "Lightsticks",
    shortDescription:
      "Compact glowing ARMY Bomb keychain charm with matte handle, keyring clasp, and collector box.",
    fullDescription:
      "Portable miniature BTS lightstick charm designed with an illuminated clear dome, matte black grip, and sturdy keyring clasp. Clip it to your backpack, concert tote, or display shelf.",
    mainImage: "/assets/products/WhatsApp Image 2025-11-28 at 11.28.41 AM (1).webp",
    galleryImages: [
      "/assets/products/WhatsApp Image 2025-11-28 at 11.28.41 AM (1).webp",
      "/assets/products/WhatsApp Image 2025-11-28 at 11.28.41 AM.webp",
      "/assets/products/WhatsApp Image 2025-11-28 at 11.28.39 AM (1).webp",
    ],
    priceUsd: 18.99,
    compareAtPriceUsd: 22.99,
    variants: {
      sizeLabel: "Size",
      sizes: [
        { label: "Small", priceUsd: 18.99, compareAtPriceUsd: 22.99 },
        { label: "Big", priceUsd: 22.99, compareAtPriceUsd: 26.99 },
      ],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#242423",
          image: "/assets/products/WhatsApp Image 2025-11-28 at 11.28.41 AM (1).webp",
        },
      ],
    },
    badge: "Fan Pick",
    featured: true,
    inStock: true,
    rating: 4.8,
    reviewCount: 164,
    tags: ["Lightsticks", "Keychain", "BTS", "Mini"],
    dimensionsNote: "Small: 9 cm (3.5 in) · Big: 11.5 cm (4.5 in)",
    specs: [
      { label: "Attachment", value: "Brushed metal keyring & lobster clasp" },
      { label: "Light Feature", value: "Warm LED globe button switch" },
    ],
  },

  // =========================================================================
  // 2. APPAREL
  // =========================================================================
  {
    id: "WB-004",
    slug: "jung-kook-inspired-golden-album-hoodie",
    sku: "WB-AP-001",
    name: "Jung Kook GOLDEN Album Pullover Hoodie",
    category: "Apparel",
    shortDescription:
      "Heavyweight relaxed fleece hoodie featuring metallic-gold GOLDEN Jung Kook front typography in 7 colors.",
    fullDescription:
      "Cozy cotton-blend pullover hoodie featuring a double-lined drawstring hood, kangaroo pocket, ribbed cuffs, and crisp metallic-gold GOLDEN / Jung Kook front print. Available in 7 signature colorways and sizes XS to XXXL.",
    mainImage: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.57 AM.webp",
    galleryImages: [
      "/assets/products/WhatsApp Image 2025-11-30 at 10.07.57 AM.webp",
      "/assets/products/golden-hoodie-blue.webp",
      "/assets/products/WhatsApp Image 2025-11-30 at 10.07.56 AM.webp",
      "/assets/products/WhatsApp Image 2025-11-30 at 10.07.59 AM.webp",
      "/assets/products/WhatsApp Image 2025-11-30 at 10.07.58 AM (1).webp",
      "/assets/products/WhatsApp Image 2025-11-30 at 10.07.57 AM (1).webp",
      "/assets/products/WhatsApp Image 2025-11-30 at 10.07.58 AM.webp",
    ],
    priceUsd: 39.99,
    compareAtPriceUsd: 49.99,
    variants: {
      sizeLabel: "Size",
      sizes: [
        { label: "XS" },
        { label: "S" },
        { label: "M" },
        { label: "L" },
        { label: "XL" },
        { label: "XXL" },
        { label: "XXXL" },
      ],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#242423",
          image: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.57 AM.webp",
        },
        {
          label: "Blue",
          swatchHex: "#23408E",
          image: "/assets/products/golden-hoodie-blue.webp",
        },
        {
          label: "White",
          swatchHex: "#F5F4F0",
          image: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.56 AM.webp",
        },
        {
          label: "Light Gray",
          swatchHex: "#B7BAC0",
          image: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.59 AM.webp",
        },
        {
          label: "Baby Pink",
          swatchHex: "#F3B6C8",
          image: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.58 AM (1).webp",
        },
        {
          label: "Forest Green",
          swatchHex: "#2A6B53",
          image: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.57 AM (1).webp",
        },
        {
          label: "Red",
          swatchHex: "#D12C26",
          image: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.58 AM.webp",
        },
      ],
    },
    badge: "7 Colors",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 312,
    tags: ["Apparel", "Hoodie", "GOLDEN", "Jung Kook"],
    specs: [
      { label: "Fabric", value: "360 GSM brushed cotton-poly fleece" },
      { label: "Fit", value: "Relaxed unisex streetwear fit" },
      { label: "Care", value: "Cold gentle wash inside out" },
    ],
  },
  {
    id: "WB-024",
    slug: "jungkook-golden-reversible-bomber-jacket",
    sku: "WB-AP-002",
    name: "Jung Kook GOLDEN Reversible Oversized Bomber Jacket",
    category: "Apparel",
    shortDescription:
      "Reversible MA-1 silhouette bomber with matte black shell, champagne gold lining, and GOLDEN tracklist back print.",
    fullDescription:
      "Statement outerwear piece inspired by Jung Kook's GOLDEN era. Wear it minimal in sleek matte black on the outside, or reverse to champagne gold satin showcasing tracklist typography. Includes bonus member photocard.",
    mainImage: "/assets/products/jk-golden-bomber.png",
    galleryImages: ["/assets/products/jk-golden-bomber.png"],
    priceUsd: 69.99,
    compareAtPriceUsd: 84.99,
    variants: {
      sizeLabel: "Size",
      sizes: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Black / Champagne",
          swatchHex: "#1E1E1C",
          image: "/assets/products/jk-golden-bomber.png",
        },
      ],
    },
    badge: "New Drop",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 89,
    tags: ["Apparel", "Jacket", "GOLDEN", "Jung Kook"],
    specs: [
      { label: "Construction", value: "Reversible flight nylon shell + satin lining" },
      { label: "Hardware", value: "Two-way metal zipper, utility sleeve pocket" },
    ],
  },
  {
    id: "WB-005",
    slug: "armyst-charcoal-zip-hoodie",
    sku: "WB-AP-003",
    name: "BTS ARMYST Oversized Zip-Up Hoodie — Charcoal",
    category: "Apparel",
    shortDescription:
      "Washed charcoal full-zip hoodie with raw-edge hem, chest embroidery, and bold ARMYST back graphic.",
    fullDescription:
      "Relaxed drop-shoulder zip hoodie in pigment-washed charcoal grey featuring contrast chest script and distressed white ARMYST back artwork. Ideal for layering over graphic tees.",
    mainImage: "/assets/products/armyst-charcoal-hoodie-front.png",
    galleryImages: [
      "/assets/products/armyst-charcoal-hoodie-front.png",
      "/assets/products/armyst-charcoal-hoodie-back.png",
    ],
    priceUsd: 24.99,
    compareAtPriceUsd: 32.99,
    variants: {
      sizeLabel: "Size",
      sizes: [
        { label: "XS" },
        { label: "S" },
        { label: "M" },
        { label: "L" },
        { label: "XL" },
        { label: "XXL" },
        { label: "XXXL" },
      ],
      colorLabel: "Color",
      colors: [
        {
          label: "Charcoal",
          swatchHex: "#4D4E52",
          image: "/assets/products/armyst-charcoal-hoodie-front.png",
        },
      ],
    },
    badge: "Save 24%",
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 118,
    tags: ["Apparel", "Hoodie", "ARMYST", "Jung Kook"],
    specs: [
      { label: "Fabric", value: "Heavyweight French terry cotton" },
      { label: "Closure", value: "Full-length metallic zip front" },
    ],
  },
  {
    id: "WB-006",
    slug: "official-style-bts-group-name-t-shirt",
    sku: "WB-AP-004",
    name: "BTS Group Name Portrait T-Shirt (OT7 Edition)",
    category: "Apparel",
    shortDescription:
      "Soft combed-cotton crew tee with 7-member portrait print in Purple Starry or Blush Pink editions.",
    fullDescription:
      "Breathable crew-neck graphic T-shirt featuring the BTS shield emblem and full seven-member portrait artwork (Jin, Suga, J-Hope, RM, Jimin, V, Jungkook). Choose between Purple Starry and Blush Pink print editions.",
    mainImage:
      "/assets/products/Official Style BTS Group Name T-Shirt _ Jin Suga J-Hope RM Jimin V Jungkook (XXL).webp",
    galleryImages: [
      "/assets/products/Official Style BTS Group Name T-Shirt _ Jin Suga J-Hope RM Jimin V Jungkook (XXL).webp",
      "/assets/products/WhatsApp Image 2025-11-30 at 12.20.23 PM.webp",
    ],
    priceUsd: 22.99,
    variants: {
      sizeLabel: "Size",
      sizes: [
        { label: "XS" },
        { label: "S" },
        { label: "M" },
        { label: "L" },
        { label: "XL" },
        { label: "XXL" },
        { label: "XXXL" },
      ],
      colorLabel: "Edition",
      colors: [
        {
          label: "Purple Print",
          swatchHex: "#7A5FA0",
          image:
            "/assets/products/Official Style BTS Group Name T-Shirt _ Jin Suga J-Hope RM Jimin V Jungkook (XXL).webp",
        },
        {
          label: "Pink Print",
          swatchHex: "#E69DB8",
          image: "/assets/products/WhatsApp Image 2025-11-30 at 12.20.23 PM.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 95,
    tags: ["Apparel", "T-Shirt", "OT7", "Group Edition"],
    specs: [
      { label: "Material", value: "100% ring-spun cotton (180 GSM)" },
      { label: "Neckline", value: "Ribbed crew neck" },
    ],
  },
  {
    id: "WB-007",
    slug: "official-style-bts-logo-hooded-sweatshirt",
    sku: "WB-AP-005",
    name: "BTS Iridescent Emblem Hooded Sweatshirt",
    category: "Apparel",
    shortDescription:
      "Classic black pullover hoodie finished with a pastel gradient BTS crest on the chest.",
    fullDescription:
      "Everyday black hooded sweatshirt featuring an iridescent pastel BTS logo print on the front, spacious kangaroo pocket, and clean solid back silhouette.",
    mainImage:
      "/assets/products/Official Style BTS Logo Hooded Sweatshirt _ Perfect ARMY Gift (XXL).webp",
    galleryImages: [
      "/assets/products/Official Style BTS Logo Hooded Sweatshirt _ Perfect ARMY Gift (XXL).webp",
      "/assets/products/WhatsApp Image 2025-11-30 at 1.11.42 PM.webp",
    ],
    priceUsd: 19.99,
    compareAtPriceUsd: 25.99,
    variants: {
      sizeLabel: "Size",
      sizes: [
        { label: "XS" },
        { label: "S" },
        { label: "M" },
        { label: "L" },
        { label: "XL" },
        { label: "XXL" },
        { label: "XXXL" },
      ],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#1F1F1F",
          image:
            "/assets/products/Official Style BTS Logo Hooded Sweatshirt _ Perfect ARMY Gift (XXL).webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 143,
    tags: ["Apparel", "Hoodie", "Logo Edition", "ARMY"],
  },
  {
    id: "WB-025",
    slug: "jungkook-golden-long-sleeve-graphic-tee",
    sku: "WB-AP-006",
    name: "Jung Kook GOLDEN Substance Long-Sleeve Tee",
    category: "Apparel",
    shortDescription:
      "Jet-black long-sleeve cotton tee with GOLDEN Substance portrait print and gold tracklist lettering.",
    fullDescription:
      "Regular-fit black long-sleeve T-shirt showcasing the GOLDEN Substance concept portrait, gold tracklist graphic on the chest, and golden neck emblem.",
    mainImage: "/assets/products/jk-golden-lstee.png",
    galleryImages: ["/assets/products/jk-golden-lstee.png"],
    priceUsd: 29.99,
    variants: {
      sizeLabel: "Size",
      sizes: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#1E1E1E",
          image: "/assets/products/jk-golden-lstee.png",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 64,
    tags: ["Apparel", "Long Sleeve", "GOLDEN", "Jung Kook"],
  },
  {
    id: "WB-026",
    slug: "v-layover-yeontan-oversized-tee",
    sku: "WB-AP-007",
    name: "V (Taehyung) Layover Yeontan Oversized T-Shirt",
    category: "Apparel",
    shortDescription:
      "Relaxed white cotton tee featuring Yeontan front photography and Layover tracklist back print.",
    fullDescription:
      "Curated from V's Layover solo collection: boxy oversized white tee available in Red-Cap Yeontan (with back tracklist) and Monochrome Yeontan editions.",
    mainImage: "/assets/products/v-layover-tee-front-redcap.png",
    galleryImages: [
      "/assets/products/v-layover-tee-front-redcap.png",
      "/assets/products/v-layover-tee-back.png",
      "/assets/products/v-layover-tee-front-mono.png",
    ],
    priceUsd: 26.99,
    variants: {
      sizeLabel: "Size",
      sizes: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }],
      colorLabel: "Print Style",
      colors: [
        {
          label: "White · Red Cap",
          swatchHex: "#D44038",
          image: "/assets/products/v-layover-tee-front-redcap.png",
        },
        {
          label: "White · Monochrome",
          swatchHex: "#E8E7E3",
          image: "/assets/products/v-layover-tee-front-mono.png",
        },
      ],
    },
    badge: "2 Styles",
    featured: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 77,
    tags: ["Apparel", "T-Shirt", "Layover", "V"],
  },
  {
    id: "WB-027",
    slug: "bts-festa-reversible-basketball-jersey",
    sku: "WB-AP-008",
    name: "BTS FESTA Reversible Mesh Basketball Jersey",
    category: "Apparel",
    shortDescription:
      "Two-in-one breathable mesh jersey reversible between Crisp White/Red and Charcoal/Blue sides.",
    fullDescription:
      "Celebrate BTS FESTA in a reversible sleeveless athletic mesh jersey with woven patch branding, contrast rib trim, and breathable double-layer mesh.",
    mainImage: "/assets/products/bts-festa-jersey.png",
    galleryImages: ["/assets/products/bts-festa-jersey.png"],
    priceUsd: 34.99,
    variants: {
      sizeLabel: "Size",
      sizes: [{ label: "M" }, { label: "L" }, { label: "XL" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Charcoal / White",
          swatchHex: "#2F3542",
          image: "/assets/products/bts-festa-jersey.png",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 52,
    tags: ["Apparel", "Jersey", "FESTA", "BTS"],
  },

  // =========================================================================
  // 3. ACCESSORIES
  // =========================================================================
  {
    id: "WB-028",
    slug: "v-layover-embroidered-cotton-cap",
    sku: "WB-AC-001",
    name: "V Layover Embroidered Cotton Ball Cap",
    category: "Accessories",
    shortDescription:
      "Washed cotton twill 6-panel cap with crisp front embroidery in Warm Beige (V logo) or Deep Navy (LAYOVER).",
    fullDescription:
      "Structured 6-panel brushed cotton dad cap with tonal stitched eyelets, pre-curved brim, and adjustable rear metal slider strap. Available in Warm Beige with minimal 'V' emblem and Deep Navy with 'LAYOVER' crest.",
    mainImage: "/assets/products/v-layover-cap-beige.png",
    galleryImages: [
      "/assets/products/v-layover-cap-beige.png",
      "/assets/products/v-layover-cap-navy.png",
    ],
    priceUsd: 18.99,
    compareAtPriceUsd: 22.99,
    variants: {
      sizeLabel: "Fit",
      sizes: [{ label: "Adjustable (One Size)" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Beige",
          swatchHex: "#DDD5C7",
          image: "/assets/products/v-layover-cap-beige.png",
        },
        {
          label: "Navy Blue",
          swatchHex: "#263159",
          image: "/assets/products/v-layover-cap-navy.png",
        },
      ],
    },
    badge: "2 Colors",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 131,
    tags: ["Accessories", "Cap", "Layover", "V"],
  },
  {
    id: "WB-008",
    slug: "aica-bts-cotton-cap-pink",
    sku: "WB-AC-002",
    name: "AICA BTS Cotton Cap — Pastel Pink",
    category: "Accessories",
    shortDescription:
      "Pastel pink cotton twill baseball cap embroidered with the crisp white BTS shield logo.",
    fullDescription:
      "Six-panel pastel pink cotton cap featuring a curved sun visor, breathable brass-tone eyelets, adjustable back strap, and white raised BTS emblem embroidery.",
    mainImage:
      "/assets/products/AICA BTS Cotton Cap - Pink, Adjustable Straps _ BTS Korean Heart Gift.webp",
    galleryImages: [
      "/assets/products/AICA BTS Cotton Cap - Pink, Adjustable Straps _ BTS Korean Heart Gift.webp",
    ],
    priceUsd: 11.99,
    variants: {
      sizeLabel: "Fit",
      sizes: [{ label: "Adjustable (One Size)" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Baby Pink",
          swatchHex: "#F2B8C6",
          image:
            "/assets/products/AICA BTS Cotton Cap - Pink, Adjustable Straps _ BTS Korean Heart Gift.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 84,
    tags: ["Accessories", "Cap", "Pink", "BTS"],
  },
  {
    id: "WB-012",
    slug: "silver-toned-bts-signature-v-bracelet",
    sku: "WB-AC-003",
    name: "Silver-Toned BTS Signature V Wristband Bracelet",
    category: "Accessories",
    shortDescription:
      "Black silicone strap paired with an engraved brushed stainless-steel V & BTS signature clasp plate.",
    fullDescription:
      "Unisex minimalist bracelet combining a sweat-resistant black silicone band, adjustable buckle closure, and polished stainless-steel plaque engraved with V's signature and the BTS emblem.",
    mainImage: "/assets/products/v-bracelet-studio-1.webp",
    galleryImages: [
      "/assets/products/v-bracelet-studio-1.webp",
      "/assets/products/pic braslate 1.webp",
      "/assets/products/v-bracelet-studio-2.webp",
      "/assets/products/v-bracelet-studio-3.webp",
    ],
    priceUsd: 8.99,
    compareAtPriceUsd: 12.99,
    variants: {
      sizeLabel: "Size",
      sizes: [{ label: "Adjustable (16–22 cm)" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Black / Silver",
          swatchHex: "#242423",
          image: "/assets/products/v-bracelet-studio-1.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 158,
    tags: ["Accessories", "Bracelet", "V Edition", "Jewelry"],
  },
  {
    id: "WB-015",
    slug: "bts-checked-school-backpack-pink",
    sku: "WB-AC-004",
    name: "BTS Checked Print School & Travel Backpack — Pink",
    category: "Accessories",
    shortDescription:
      "Multi-pocket blush pink plaid daypack with iridescent BTS crest, A4 capacity, and luggage strap.",
    fullDescription:
      "Spacious multi-layer school and travel backpack (42 × 30 × 23 cm / 16.5 × 11.8 × 9 in) crafted in water-repellent blush pink fabric with lilac plaid front organizer pockets, padded breathable shoulder straps, and rear luggage pass-through strap.",
    mainImage: "/assets/products/WhatsApp Image 2026-01-03 at 12.02.13 PM (2).webp",
    galleryImages: [
      "/assets/products/WhatsApp Image 2026-01-03 at 12.02.13 PM (2).webp",
      "/assets/products/WhatsApp Image 2026-01-03 at 12.02.13 PM (1).webp",
      "/assets/products/WhatsApp Image 2026-01-03 at 12.02.13 PM (3).webp",
      "/assets/products/WhatsApp Image 2026-01-03 at 12.02.14 PM.webp",
      "/assets/products/WhatsApp Image 2026-01-03 at 12.02.14 PM (2).webp",
      "/assets/products/WhatsApp Image 2026-01-03 at 12.02.15 PM (1).webp",
    ],
    priceUsd: 14.99,
    compareAtPriceUsd: 19.99,
    variants: {
      sizeLabel: "Capacity",
      sizes: [{ label: "28L (16.5 × 11.8 in)" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Baby Pink",
          swatchHex: "#E9AFC1",
          image: "/assets/products/WhatsApp Image 2026-01-03 at 12.02.13 PM (2).webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 206,
    tags: ["Accessories", "Backpack", "Pink", "School"],
    dimensionsNote: "42 × 30 × 23 cm (16.5 × 11.8 × 9 in) · Fits 15.6\" laptop",
  },
  {
    id: "WB-016",
    slug: "palay-teens-bts-usb-backpack-black",
    sku: "WB-AC-005",
    name: "PALAY BTS Lace-Up USB Laptop Backpack — 35L",
    category: "Accessories",
    shortDescription:
      "35L black canvas daypack with external USB charging port, headset pass-through, chain accent, and fluffy pom-pom charm.",
    fullDescription:
      "Full-featured 35-liter black BTS college and travel backpack equipped with built-in external USB charging interface, headphone port, ribbon lace-up front panel, detachable silver chain, BTS member webbing straps, and pink pom-pom keychain.",
    mainImage: "/assets/products/palay-backpack-main.webp",
    galleryImages: [
      "/assets/products/palay-backpack-main.webp",
      "/assets/products/palay-backpack-2.webp",
      "/assets/products/palay-backpack-3.webp",
      "/assets/products/palay-backpack-4.webp",
      "/assets/products/palay-backpack-5.webp",
      "/assets/products/palay-backpack-6.webp",
      "/assets/products/palay-backpack-7.webp",
    ],
    priceUsd: 19.99,
    compareAtPriceUsd: 26.99,
    variants: {
      sizeLabel: "Capacity",
      sizes: [{ label: "35L (Laptop Fit)" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#1E1E1E",
          image: "/assets/products/palay-backpack-main.webp",
        },
      ],
    },
    badge: "USB Port",
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 119,
    tags: ["Accessories", "Backpack", "USB", "Black"],
    dimensionsNote: "35 Liter · Fits 15.6\" Laptop",
  },
  {
    id: "WB-019",
    slug: "bts-jimin-heart-chain-backpack",
    sku: "WB-AC-006",
    name: "Korean K-Pop BTS Jimin Chain Backpack",
    category: "Accessories",
    shortDescription:
      "Sleek black school and everyday backpack featuring crisp BTS crest and Jimin heart signature with silver chain.",
    fullDescription:
      "Compact everyday black canvas backpack styled with the white BTS shield logo, Jimin heart print on the front zip pocket, eyelet hardware, and removable silver curb chain.",
    mainImage: "/assets/products/jimin-chain-backpack-main.webp",
    galleryImages: [
      "/assets/products/jimin-chain-backpack-main.webp",
      "/assets/products/jimin-chain-backpack-2.webp",
      "/assets/products/jimin-chain-backpack-3.webp",
    ],
    priceUsd: 18.99,
    variants: {
      sizeLabel: "Size",
      sizes: [{ label: "Standard (22L)" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#1F1F1F",
          image: "/assets/products/jimin-chain-backpack-main.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.6,
    reviewCount: 74,
    tags: ["Accessories", "Backpack", "Jimin", "Black"],
  },
  {
    id: "WB-020",
    slug: "bts-jungkook-chain-backpack",
    sku: "WB-AC-007",
    name: "Korean K-Pop BTS Jung Kook Chain Backpack",
    category: "Accessories",
    shortDescription:
      "Black everyday college backpack printed with BTS shield emblem, Jung Kook front typography, and silver chain.",
    fullDescription:
      "Lightweight everyday black backpack showcasing crisp white BTS logo, bold Jung Kook front pocket print, padded shoulder straps, and removable silver chain detail.",
    mainImage: "/assets/products/jk-chain-backpack-main.webp",
    galleryImages: [
      "/assets/products/jk-chain-backpack-main.webp",
      "/assets/products/jk-chain-backpack-2.webp",
    ],
    priceUsd: 19.99,
    variants: {
      sizeLabel: "Size",
      sizes: [{ label: "Standard (22L)" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#1F1F1F",
          image: "/assets/products/jk-chain-backpack-main.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 68,
    tags: ["Accessories", "Backpack", "Jung Kook", "Black"],
  },
  {
    id: "WB-029",
    slug: "bts-in-the-seom-plush-face-keyring",
    sku: "WB-AC-008",
    name: "BTS FESTA In The Seom Plush Face Keyring",
    category: "Accessories",
    shortDescription:
      "Adorable plush character bag charm with acrylic member name tag — select your favorite BTS member.",
    fullDescription:
      "Official-style BTS Island: In The Seom plush face keyring in cozy animal hoodies (Bumblebee RM, Bunny Jin, Cow Suga, Dino J-Hope, Dragon Jimin, Frog V, Cat Jung Kook) complete with swivel clasp and acrylic name charm.",
    mainImage: "/assets/products/bts-festa-keyring.jpg",
    galleryImages: ["/assets/products/bts-festa-keyring.jpg"],
    priceUsd: 16.99,
    compareAtPriceUsd: 20.99,
    variants: {
      sizeLabel: "Member",
      sizes: [
        { label: "Jung Kook" },
        { label: "V" },
        { label: "Jimin" },
        { label: "RM" },
        { label: "Jin" },
        { label: "Suga" },
        { label: "J-Hope" },
      ],
      colorLabel: "Finish",
      colors: [
        {
          label: "Pastel Plush",
          swatchHex: "#9380A7",
          image: "/assets/products/bts-festa-keyring.jpg",
        },
      ],
    },
    badge: "7 Members",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 192,
    tags: ["Accessories", "Keyring", "Plush", "FESTA"],
  },

  // =========================================================================
  // 4. ALBUMS & PHOTOCARDS
  // =========================================================================
  {
    id: "WB-021",
    slug: "bangtan-arirang-photocard-limited-edition",
    sku: "WB-AL-001",
    name: "Bangtan Arirang Photocard Box (55-Card Limited Edition)",
    category: "Albums & Photocards",
    shortDescription:
      "Collector box of 55 high-gloss double-sided BTS Arirang lomo photocards featuring all 7 members.",
    fullDescription:
      "Limited-edition 55-piece BTS Arirang collector photocard box printed on heavyweight 350 GSM coated card stock with rounded corners, member solo portraits, group spreads, and signature backs.",
    mainImage: "/assets/products/arirang-photocard-main.png",
    galleryImages: [
      "/assets/products/arirang-photocard-main.png",
      "/assets/products/arirang-photocard-2.png",
      "/assets/products/arirang-photocard-3.png",
      "/assets/products/arirang-photocard-4.png",
      "/assets/products/arirang-photocard-5.png",
      "/assets/products/arirang-photocard-6.png",
    ],
    priceUsd: 22.99,
    compareAtPriceUsd: 27.99,
    variants: {
      sizeLabel: "Pack",
      sizes: [
        { label: "55 Cards (Full Box)", priceUsd: 22.99 },
        { label: "55 Cards + Acrylic Stand", priceUsd: 26.99 },
      ],
    },
    badge: "55 Cards",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 215,
    tags: ["Albums & Photocards", "Photocard", "Lomo", "BTS"],
    dimensionsNote: "Card size: 8.6 × 5.7 cm (3.4 × 2.2 in) · 55 cards per box",
  },
  {
    id: "WB-030",
    slug: "bts-proof-anthology-album",
    sku: "WB-AL-002",
    name: "BTS — [Proof] Anthology 3-CD Album",
    category: "Albums & Photocards",
    shortDescription:
      "Iconic 3-CD BTS anthology album available in Deluxe Standard Edition or Compact Edition with photocards.",
    fullDescription:
      "BTS's definitive anthology album celebrating nine years of discography across 3 CDs. Choose between the full Standard Collector Box (4 photobooks, 7-photocard set + random photocard + postcard) or the streamlined Compact Edition.",
    mainImage: "/assets/products/bts-proof-standard.jpg",
    galleryImages: [
      "/assets/products/bts-proof-standard.jpg",
      "/assets/products/bts-proof-compact.jpg",
    ],
    priceUsd: 44.99,
    compareAtPriceUsd: 54.99,
    variants: {
      sizeLabel: "Edition",
      sizes: [
        { label: "Standard Edition (3 CD)", priceUsd: 44.99, compareAtPriceUsd: 54.99 },
        { label: "Compact Edition (3 CD)", priceUsd: 18.99, compareAtPriceUsd: 22.99 },
      ],
      colorLabel: "Package",
      colors: [
        {
          label: "Standard Box",
          swatchHex: "#1B1B1B",
          image: "/assets/products/bts-proof-standard.jpg",
        },
        {
          label: "Compact Sleeve",
          swatchHex: "#8D8A86",
          image: "/assets/products/bts-proof-compact.jpg",
        },
      ],
    },
    badge: "Official CD",
    featured: true,
    inStock: true,
    rating: 5.0,
    reviewCount: 340,
    tags: ["Albums & Photocards", "Proof", "CD", "BTS"],
  },
  {
    id: "WB-031",
    slug: "jungkook-golden-solo-album",
    sku: "WB-AL-003",
    name: "Jung Kook — [GOLDEN] 1st Solo Album",
    category: "Albums & Photocards",
    shortDescription:
      "Jung Kook's record-breaking solo album with photobook, photocards, postcards, and poster in Shine, Solid & Substance versions.",
    fullDescription:
      "Complete your shelf with Jung Kook's debut solo album GOLDEN featuring hit singles Seven, 3D, and Standing Next to You. Select Shine (Ivory), Solid (Forest Green), Substance (Deep Navy), or the complete 3-Version Collector Set.",
    mainImage: "/assets/products/jk-golden-album-set.jpg",
    galleryImages: ["/assets/products/jk-golden-album-set.jpg"],
    priceUsd: 17.99,
    variants: {
      sizeLabel: "Pack",
      sizes: [
        { label: "Single Version", priceUsd: 17.99 },
        { label: "3-Version Set", priceUsd: 48.99, compareAtPriceUsd: 54.99 },
      ],
      colorLabel: "Version",
      colors: [
        {
          label: "Forest Green (Solid)",
          swatchHex: "#1B4D3E",
          image: "/assets/products/jk-golden-album-set.jpg",
        },
        {
          label: "White (Shine)",
          swatchHex: "#ECEAE2",
          image: "/assets/products/jk-golden-album-set.jpg",
        },
        {
          label: "Navy Blue (Substance)",
          swatchHex: "#1D2B44",
          image: "/assets/products/jk-golden-album-set.jpg",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 187,
    tags: ["Albums & Photocards", "GOLDEN", "Jung Kook", "CD"],
  },
  {
    id: "WB-032",
    slug: "v-layover-1st-solo-album",
    sku: "WB-AL-004",
    name: "V (Kim Taehyung) — [Layover] 1st Solo Album",
    category: "Albums & Photocards",
    shortDescription:
      "Keepsake parcel-box album by V featuring 124-page photobook, 5 photocards, lyric book, and Yeontan artwork.",
    fullDescription:
      "V's warm, soulful solo debut album packaged in his signature kraft mail-parcel box with ribbon wrap, two photobooks, five photocards, postcards, and checklist.",
    mainImage: "/assets/products/v-layover-album-set.jpg",
    galleryImages: [
      "/assets/products/v-layover-album-set.jpg",
      "/assets/products/v-layover-album-weverse.jpg",
    ],
    priceUsd: 19.99,
    variants: {
      sizeLabel: "Edition",
      sizes: [
        { label: "Photobook Box", priceUsd: 19.99 },
        { label: "Weverse Ver.", priceUsd: 12.99 },
      ],
      colorLabel: "Ribbon Color",
      colors: [
        {
          label: "Purple",
          swatchHex: "#7D5A94",
          image: "/assets/products/v-layover-album-set.jpg",
        },
        {
          label: "Blue",
          swatchHex: "#4F82A6",
          image: "/assets/products/v-layover-album-set.jpg",
        },
        {
          label: "Green",
          swatchHex: "#5C8A3C",
          image: "/assets/products/v-layover-album-set.jpg",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 146,
    tags: ["Albums & Photocards", "Layover", "V", "CD"],
  },
  {
    id: "WB-033",
    slug: "bts-map-of-the-soul-7-album",
    sku: "WB-AL-005",
    name: "BTS — [Map Of The Soul: 7] 4th Studio Album",
    category: "Albums & Photocards",
    shortDescription:
      "20-track studio album featuring ON and Black Swan with 36-page photobook, lyric book, notes, and random photocard.",
    fullDescription:
      "Choose your preferred version (Ver. 01 through Ver. 04) of BTS's landmark fourth studio album, packed with oversized photobook sheets, coloring paper, stickers, and official photocard.",
    mainImage: "/assets/products/bts-mots7-cover.jpg",
    galleryImages: ["/assets/products/bts-mots7-cover.jpg"],
    priceUsd: 18.99,
    variants: {
      sizeLabel: "Version",
      sizes: [
        { label: "Version 01" },
        { label: "Version 02" },
        { label: "Version 03" },
        { label: "Version 04" },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 229,
    tags: ["Albums & Photocards", "Map of the Soul", "CD", "BTS"],
  },
  {
    id: "WB-034",
    slug: "bts-love-yourself-answer-album",
    sku: "WB-AL-006",
    name: "BTS — [Love Yourself 結 'Answer'] Repackage 2-CD Album",
    category: "Albums & Photocards",
    shortDescription:
      "Holographic pastel Love Yourself Answer 2-CD album in S, E, L, or F collector editions.",
    fullDescription:
      "Two-CD repackage album featuring IDOL, Euphoria, and Epiphany inside an iridescent prism sleeve with 116-page photobook, HYYH notes, sticker sheet, and random photocard.",
    mainImage: "/assets/products/bts-ly-answer-cover.jpg",
    galleryImages: [
      "/assets/products/bts-ly-answer-cover.jpg",
      "/assets/products/bts-ly-answer-versions.jpg",
    ],
    priceUsd: 17.99,
    variants: {
      sizeLabel: "Version",
      sizes: [
        { label: "Ver. S" },
        { label: "Ver. E" },
        { label: "Ver. L" },
        { label: "Ver. F" },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 198,
    tags: ["Albums & Photocards", "Love Yourself", "CD", "BTS"],
  },
  {
    id: "WB-035",
    slug: "bts-festa-capsule-mini-album-keyring",
    sku: "WB-AL-007",
    name: "BTS FESTA Capsule Mini Album Keyring",
    category: "Albums & Photocards",
    shortDescription:
      "Gachapon capsule collectible holding a miniature NFC album jewel case, acrylic charm, and photocard.",
    fullDescription:
      "Blind-capsule mini album collectible featuring a sleek matte black BTS capsule shell, miniature CD jewel-case keychain, and surprise album era edition.",
    mainImage: "/assets/products/bts-festa-capsule-album.jpg",
    galleryImages: ["/assets/products/bts-festa-capsule-album.jpg"],
    priceUsd: 16.99,
    variants: {
      sizeLabel: "Pack",
      sizes: [
        { label: "1 Capsule (Random)", priceUsd: 16.99 },
        { label: "3 Capsule Bundle", priceUsd: 44.99, compareAtPriceUsd: 50.97 },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 73,
    tags: ["Albums & Photocards", "FESTA", "Mini Album", "Keyring"],
  },

  // =========================================================================
  // 5. GIFTS & COLLECTIBLES
  // =========================================================================
  {
    id: "WB-009",
    slug: "army-bts-exclusive-merch-box",
    sku: "WB-GC-001",
    name: "ARMY BTS Exclusive Merch Gift Box",
    category: "Gifts & Collectibles",
    shortDescription:
      "Curated BTS collector gift box packed with tees, mug, notebook, posters, keychains & keepsakes across 4 era themes.",
    fullDescription:
      "Gift-ready ARMY collector box packed with apparel, stationery, coasters, poster prints, and era keepsakes. Choose from four signature themes: Bangtan Purple, BTS World, Love Yourself Tear, or Butter Edition.",
    mainImage: "/assets/products/WhatsApp Image 2025-12-02 at 7.16.17 AM.webp",
    galleryImages: [
      "/assets/products/WhatsApp Image 2025-12-02 at 7.16.17 AM.webp",
      "/assets/products/WhatsApp Image 2025-12-02 at 7.16.16 AM (1).webp",
      "/assets/products/WhatsApp Image 2025-12-02 at 7.19.18 AM.webp",
      "/assets/products/WhatsApp Image 2025-12-02 at 7.16.16 AM (2).webp",
    ],
    priceUsd: 34.99,
    compareAtPriceUsd: 44.99,
    variants: {
      sizeLabel: "Tee Size Inside",
      sizes: [{ label: "S" }, { label: "M" }, { label: "L" }, { label: "XL" }],
      colorLabel: "Box Edition",
      colors: [
        {
          label: "Purple (Bangtan)",
          swatchHex: "#6E5B82",
          image: "/assets/products/WhatsApp Image 2025-12-02 at 7.16.17 AM.webp",
        },
        {
          label: "Pink (BTS World)",
          swatchHex: "#E3899B",
          image: "/assets/products/WhatsApp Image 2025-12-02 at 7.16.16 AM (1).webp",
        },
        {
          label: "Navy (LY Tear)",
          swatchHex: "#3B4666",
          image: "/assets/products/WhatsApp Image 2025-12-02 at 7.19.18 AM.webp",
        },
        {
          label: "Yellow (Butter)",
          swatchHex: "#F2C94C",
          image: "/assets/products/WhatsApp Image 2025-12-02 at 7.16.16 AM (2).webp",
        },
      ],
    },
    badge: "4 Editions",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 221,
    tags: ["Gifts & Collectibles", "Merch Box", "ARMY", "Gift"],
  },
  {
    id: "WB-018",
    slug: "woopme-bts-8-product-gift-kit",
    sku: "WB-GC-002",
    name: "Woopme BTS ARMY 8-Product Mega Gift Kit",
    category: "Gifts & Collectibles",
    shortDescription:
      "Complete 8-item ARMY starter pack: BTS logo T-shirt, group tote bag, ceramic mug, badge, 2 keychains, sticker sheets & posters.",
    fullDescription:
      "All-in-one 8-piece BTS gift bundle featuring a black BTS gradient T-shirt, canvas OT7 tote bag, ceramic ARMY mug, keychain charm, strap keychain, button pin, photocard sticker sheets, and mini poster pack.",
    mainImage: "/assets/products/woopme-gift-kit-main.webp",
    galleryImages: [
      "/assets/products/woopme-gift-kit-main.webp",
      "/assets/products/woopme-gift-kit-2.webp",
      "/assets/products/woopme-gift-kit-3.webp",
      "/assets/products/woopme-gift-kit-4.webp",
      "/assets/products/woopme-gift-kit-5.webp",
    ],
    priceUsd: 56.99,
    compareAtPriceUsd: 68.99,
    variants: {
      sizeLabel: "T-Shirt Size",
      sizes: [
        { label: "S" },
        { label: "M" },
        { label: "L" },
        { label: "XL" },
        { label: "XXL" },
      ],
      colorLabel: "Color",
      colors: [
        {
          label: "Black / Purple",
          swatchHex: "#242423",
          image: "/assets/products/woopme-gift-kit-main.webp",
        },
      ],
    },
    badge: "8-Piece Set",
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 109,
    tags: ["Gifts & Collectibles", "Gift Kit", "Bundle", "BTS"],
  },
  {
    id: "WB-017",
    slug: "bts-kim-taehyung-zeroid-skincare-bundle",
    sku: "WB-GC-003",
    name: "Kim Taehyung (V) Zeroid 7-Piece K-Beauty Skincare Bundle",
    category: "Gifts & Collectibles",
    shortDescription:
      "Complete K-beauty routine curated around Kim Taehyung's favorites: Zeroid Pimprove Toner, Moisturizer, Cleanser, Sheet Mask, Lip Care & Sunscreen.",
    fullDescription:
      "Seven-piece dermatologist-loved Korean skincare collection featuring Zeroid Pimprove Toner (200 ml), Zeroid Pimprove Moisturizer (100 ml), Gentle Facial Cleanser, Hydrating Essence Toner, Soothing Sheet Mask, Vaseline Lip Therapy, and UV Defense Sunscreen.",
    mainImage: "/assets/products/taehyung-skincare-3.webp",
    galleryImages: [
      "/assets/products/taehyung-skincare-3.webp",
      "/assets/products/taehyung-skincare-main.webp",
      "/assets/products/taehyung-skincare-2.webp",
      "/assets/products/taehyung-skincare-4.webp",
      "/assets/products/taehyung-skincare-5.webp",
    ],
    priceUsd: 56.99,
    compareAtPriceUsd: 66.99,
    variants: {
      sizeLabel: "Set",
      sizes: [
        { label: "7-Piece Full Routine", priceUsd: 56.99, compareAtPriceUsd: 66.99 },
        { label: "Zeroid Duo (Toner + Cream)", priceUsd: 34.99 },
      ],
    },
    badge: "K-Beauty Set",
    featured: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 94,
    tags: ["Gifts & Collectibles", "Skincare", "Taehyung", "V"],
  },
  {
    id: "WB-013",
    slug: "bts-we-are-bulletproof-inspired-light-box",
    sku: "WB-GC-004",
    name: 'BTS "We are Bulletproof" LED Paper-Cut Light Box',
    category: "Gifts & Collectibles",
    shortDescription:
      "Warm backlit 3D paper-cut shadow frame illustrating 7 member silhouettes beneath a glowing cosmic whale sky.",
    fullDescription:
      "Multi-layered paper-cut LED shadow box inspired by 'We are Bulletproof: the Eternal', casting warm amber-rose ambient light through intricate member silhouettes, clouds, stars, and the purple whale. USB-powered with inline switch.",
    mainImage: "/assets/products/BTS _We are Bulletproof_ Inspired Light Box.webp",
    galleryImages: [
      "/assets/products/BTS _We are Bulletproof_ Inspired Light Box.webp",
      "/assets/products/lightbox-collection.webp",
      "/assets/products/lightbox-angle-2.webp",
      "/assets/products/lightbox-angle-3.webp",
      "/assets/products/lightbox-angle-4.webp",
    ],
    priceUsd: 18.99,
    compareAtPriceUsd: 24.99,
    variants: {
      sizeLabel: "Frame Size",
      sizes: [
        { label: "Standard (8 × 8 in)", priceUsd: 18.99 },
        { label: "Large (10 × 10 in)", priceUsd: 23.99 },
      ],
      colorLabel: "Frame",
      colors: [
        {
          label: "Black",
          swatchHex: "#242423",
          image: "/assets/products/BTS _We are Bulletproof_ Inspired Light Box.webp",
        },
      ],
    },
    badge: "Room Decor",
    featured: true,
    inStock: true,
    rating: 4.9,
    reviewCount: 183,
    tags: ["Gifts & Collectibles", "Light Box", "Decor", "BTS"],
  },
  {
    id: "WB-003",
    slug: "advent-calendar-bts-christmas-edition",
    sku: "WB-GC-005",
    name: "Advent Calendar BTS Holiday Edition (24 Ornaments)",
    category: "Gifts & Collectibles",
    shortDescription:
      "Purple keepsake book-style advent calendar holding 24 chibi BTS character & emblem ornaments.",
    fullDescription:
      "Hardcover purple gift-box calendar titled '24 Days of Borahae Magic' holding 24 numbered drawers with miniature hanging ornaments inspired by BTS members, lightsticks, and iconic eras.",
    mainImage: "/assets/products/WhatsApp Image 2025-11-28 at 11.12.38 AM.webp",
    galleryImages: [
      "/assets/products/WhatsApp Image 2025-11-28 at 11.12.38 AM.webp",
      "/assets/products/advent-calendar-2.webp",
    ],
    priceUsd: 34.99,
    compareAtPriceUsd: 42.99,
    variants: {
      sizeLabel: "Edition",
      sizes: [{ label: "24-Ornament Gift Box" }],
      colorLabel: "Color",
      colors: [
        {
          label: "Purple",
          swatchHex: "#7A5FA0",
          image: "/assets/products/WhatsApp Image 2025-11-28 at 11.12.38 AM.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 127,
    tags: ["Gifts & Collectibles", "Advent Calendar", "Ornaments", "Gift"],
  },
  {
    id: "WB-010",
    slug: "bts-standing-action-figure-pack-of-7",
    sku: "WB-GC-006",
    name: "BTS Standing Action Figure Set (Pack of 7 · 16 cm)",
    category: "Gifts & Collectibles",
    shortDescription:
      "Complete 7-member chibi standing figurine pack (16 cm / 6.3 in tall) with individual display bases for desks and shelves.",
    fullDescription:
      "Collectible set of 7 standing BTS character figures crafted in durable PVC (16 cm / 6.3 in height) with detachable black circular bases — suited for desks, display shelves, dashboards, and cake toppers.",
    mainImage: "/assets/products/WhatsApp Image 2025-12-02 at 8.13.22 AM (1).webp",
    galleryImages: [
      "/assets/products/WhatsApp Image 2025-12-02 at 8.13.22 AM (1).webp",
      "/assets/products/WhatsApp Image 2025-12-02 at 8.13.22 AM (2).webp",
      "/assets/products/WhatsApp Image 2025-12-02 at 8.13.23 AM.webp",
    ],
    priceUsd: 14.99,
    compareAtPriceUsd: 18.99,
    variants: {
      sizeLabel: "Pack",
      sizes: [{ label: "Pack of 7 (6.3 in)" }],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 175,
    tags: ["Gifts & Collectibles", "Action Figure", "Pack of 7", "Desk"],
    dimensionsNote: "Height: 16 cm (6.3 in) per figure · Set of 7",
  },
  {
    id: "WB-011",
    slug: "bts-signature-printed-mug-set",
    sku: "WB-GC-007",
    name: "BTS Pastel Gradient & Signature Ceramic Mug",
    category: "Gifts & Collectibles",
    shortDescription:
      "Glossy black ceramic coffee mug (11 oz) printed with the iridescent BTS shield and all seven member autographs.",
    fullDescription:
      "11 oz (330 ml) microwave-safe ceramic mug wrapped in a jet-black finish with pastel gradient BTS emblem and crisp white facsimile signatures of RM, Jin, Suga, J-Hope, Jimin, V, and Jung Kook.",
    mainImage: "/assets/products/bts-signature-mug-set.webp",
    galleryImages: ["/assets/products/bts-signature-mug-set.webp"],
    priceUsd: 12.99,
    variants: {
      sizeLabel: "Pack",
      sizes: [
        { label: "Ceramic Mug (11 oz)", priceUsd: 12.99 },
        { label: "Mug + Bottle + Cushion Set", priceUsd: 24.99 },
      ],
      colorLabel: "Color",
      colors: [
        {
          label: "Black",
          swatchHex: "#1E1E1E",
          image: "/assets/products/bts-signature-mug-set.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.7,
    reviewCount: 88,
    tags: ["Gifts & Collectibles", "Mug", "Signatures", "BTS"],
  },
  {
    id: "WB-014",
    slug: "inspire-ta-bts-framed-wall-poster",
    sku: "WB-GC-008",
    name: "Inspire TA BTS Laminated Framed Wall Poster (12 × 9 Inch)",
    category: "Gifts & Collectibles",
    shortDescription:
      "Matte-laminated OT7 monochrome suit portrait print mounted in a ready-to-hang 12 × 9 inch black wall frame.",
    fullDescription:
      "High-definition matte-laminated wall print showcasing all seven BTS members in tailored suiting, framed behind scratch-resistant acrylic inside a sleek 12 × 9 inch matte black gallery frame.",
    mainImage: "/assets/products/bts-framed-poster-12x9.webp",
    galleryImages: ["/assets/products/bts-framed-poster-12x9.webp"],
    priceUsd: 14.99,
    variants: {
      sizeLabel: "Size",
      sizes: [
        { label: "12 × 9 in (Framed)", priceUsd: 14.99 },
        { label: "18 × 12 in (Framed)", priceUsd: 19.99 },
      ],
      colorLabel: "Frame",
      colors: [
        {
          label: "Black Frame",
          swatchHex: "#242423",
          image: "/assets/products/bts-framed-poster-12x9.webp",
        },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.8,
    reviewCount: 62,
    tags: ["Gifts & Collectibles", "Poster", "Wall Frame", "BTS"],
    dimensionsNote: "12 × 9 inch ready-to-hang black frame",
  },
  {
    id: "WB-036",
    slug: "bts-x-dm4-collectible-plush-doll",
    sku: "WB-GC-009",
    name: "BTS × DM4 Edition Collectible Plush Toy",
    category: "Gifts & Collectibles",
    shortDescription:
      "Limited crossover soft velour plush character doll styled in Permission to Dance inspired outfits.",
    fullDescription:
      "Ultra-soft crossover plush collectible dressed in iconic BTS Permission to Dance western denim outfits with embroidered facial features. Pick your favorite member character or collect the full squad.",
    mainImage: "/assets/products/bts-dm4-plush-set.jpg",
    galleryImages: ["/assets/products/bts-dm4-plush-set.jpg"],
    priceUsd: 22.99,
    variants: {
      sizeLabel: "Member",
      sizes: [
        { label: "Jung Kook" },
        { label: "V" },
        { label: "Jimin" },
        { label: "RM" },
        { label: "Jin" },
        { label: "Suga" },
        { label: "J-Hope" },
      ],
    },
    featured: false,
    inStock: true,
    rating: 4.9,
    reviewCount: 71,
    tags: ["Gifts & Collectibles", "Plush", "BTS", "Toy"],
  },
];

export const ACTIVE_CATEGORIES: ProductCategory[] = [
  "Lightsticks",
  "Apparel",
  "Accessories",
  "Albums & Photocards",
  "Gifts & Collectibles",
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    slug: "Lightsticks",
    name: "Lightsticks",
    eyebrow: "CONCERT ESSENTIALS",
    description: "Official-style ARMY Bomb Ver. 4 and mini lightstick keychains.",
    image: "/assets/products/army-bomb-ver4-main.png",
    toneClass: "bg-[#1F1E1C]",
  },
  {
    slug: "Apparel",
    name: "Apparel",
    eyebrow: "HOODIES, TEES & JACKETS",
    description: "GOLDEN hoodies, reversible bombers, and graphic tees.",
    image: "/assets/products/WhatsApp Image 2025-11-30 at 10.07.57 AM.webp",
    toneClass: "bg-[#EFECE6]",
  },
  {
    slug: "Accessories",
    name: "Accessories",
    eyebrow: "BAGS, CAPS & CHARMS",
    description: "Backpacks, embroidered cotton caps, plush keyrings, and jewelry.",
    image: "/assets/products/v-layover-cap-beige.png",
    toneClass: "bg-[#E8E1EE]",
  },
  {
    slug: "Albums & Photocards",
    name: "Albums & Photocards",
    eyebrow: "OFFICIAL CDS & LOMO BOXES",
    description: "Proof, GOLDEN, Layover, MOTS:7 albums and 55-card boxes.",
    image: "/assets/products/arirang-photocard-main.png",
    toneClass: "bg-[#EAE5EA]",
  },
  {
    slug: "Gifts & Collectibles",
    name: "Gifts & Collectibles",
    eyebrow: "BOXES, FIGURES & DECOR",
    description: "8-piece gift kits, LED light boxes, K-beauty sets, and figures.",
    image: "/assets/products/woopme-gift-kit-main.webp",
    toneClass: "bg-[#EFECE6]",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const rest = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category !== product.category
  );
  return [...sameCategory, ...rest].slice(0, limit);
}
