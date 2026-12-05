import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Package,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { ACTIVE_CATEGORIES, CATEGORY_TILES, PRODUCTS } from "../data/products";
import { SITE_CONFIG } from "../data/siteConfig";
import { formatUsd } from "../utils/format";
import { LinkButton } from "../components/common/Button";
import { PageMeta } from "../components/common/PageMeta";
import { SmartImage } from "../components/common/SmartImage";
import { ProductCard } from "../components/product/ProductCard";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type HomeShelfTab = "Featured" | (typeof ACTIVE_CATEGORIES)[number];

export function Home() {
  const [activeTab, setActiveTab] = useState<HomeShelfTab>("Featured");
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const heroProducts = [
    PRODUCTS.find((p) => p.id === "WB-001") ?? PRODUCTS[0],
    PRODUCTS.find((p) => p.id === "WB-004") ?? PRODUCTS[1],
  ];

  const shelfProducts = (
    activeTab === "Featured"
      ? PRODUCTS.filter((p) => p.featured)
      : PRODUCTS.filter((p) => p.category === activeTab)
  ).slice(0, 8);

  const validateEmail = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Please enter an email address.";
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Enter a valid email address in the format name@example.com.";
    }
    return null;
  };

  const handleNewsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    setEmailTouched(true);
    const err = validateEmail(email);
    setEmailError(err);
    if (err) {
      document.getElementById("newsletter-email")?.focus();
      return;
    }
    setSubscribedEmail(email.trim());
    setEmail("");
    setEmailTouched(false);
    setEmailError(null);
  };

  return (
    <>
      <PageMeta
        title="WINTERBEAR — Global K-Pop Merch, Lightsticks, Apparel & Albums"
        description="Shop BTS lightsticks, GOLDEN hoodies, official-style albums, photocards, backpacks, and gift sets in USD with worldwide shipping."
      />

      {/* A. Shoppable Hero Section */}
      <section className="relative bg-[#F8F7F4] border-b border-[#DED8CE]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Hero Copy */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 space-y-4 sm:space-y-5"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#E8E1EE] border border-[#9380A7]/35">
                <span className="w-2 h-2 rounded-full bg-[#6E5B82]" aria-hidden="true" />
                <p className="m-0 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#292722]">
                  {SITE_CONFIG.hero.eyebrow}
                </p>
              </div>

              <h1 className="m-0 text-3xl sm:text-5xl xl:text-[60px] font-medium tracking-[-0.035em] leading-[1.04] text-[#292722]">
                {SITE_CONFIG.hero.headlineLine1}{" "}
                <em className="font-editorial italic font-medium text-[#6E5B82]">
                  {SITE_CONFIG.hero.headlineEmphasis}
                </em>{" "}
                <span className="block">{SITE_CONFIG.hero.headlineLine3}</span>
              </h1>

              <p className="m-0 text-sm sm:text-base text-[#5C574E] leading-relaxed max-w-lg">
                {SITE_CONFIG.hero.supportingText}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <LinkButton to="/shop" variant="primary" size="lg">
                  <span>
                    {SITE_CONFIG.hero.primaryCta} ({PRODUCTS.length})
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </LinkButton>
                <LinkButton
                  to="/shop?category=Lightsticks"
                  variant="secondary"
                  size="lg"
                >
                  <span>{SITE_CONFIG.hero.secondaryCta}</span>
                </LinkButton>
              </div>

              {/* Quick Category Pills — swipeable on mobile */}
              <div className="pt-2 flex overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 no-scrollbar">
                {ACTIVE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="shrink-0 min-h-[38px] inline-flex items-center px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase bg-[#FFFFFF] border border-[#DED8CE] text-[#292722] hover:border-[#292722] hover:bg-[#E8E1EE]/50 transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Hero 2-Up Shoppable Cards (side-by-side even on phones) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4"
            >
              {heroProducts.map((item, idx) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="group bg-[#FFFFFF] border border-[#DED8CE] hover:border-[#292722] transition-colors flex flex-col"
                >
                  <div className="relative aspect-[4/4.4] bg-[#EFECE6] overflow-hidden border-b border-[#DED8CE]">
                    <SmartImage
                      src={item.mainImage}
                      alt={item.name}
                      priority={idx === 0}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    {item.badge && (
                      <span className="absolute top-2 left-2 bg-[#292722] text-[#F8F7F4] px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-3 sm:p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="m-0 text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] uppercase text-[#6E5B82] truncate">
                        {item.category}
                      </p>
                      <h2 className="m-0 text-xs sm:text-sm font-medium text-[#292722] truncate mt-0.5">
                        {item.name}
                      </h2>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-xs sm:text-sm font-bold text-[#292722] tabular-nums">
                          {formatUsd(item.priceUsd)}
                        </span>
                        {item.compareAtPriceUsd && (
                          <span className="text-[11px] line-through text-[#7B746B] tabular-nums">
                            {formatUsd(item.compareAtPriceUsd)}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="hidden sm:flex w-8 h-8 rounded-full border border-[#DED8CE] items-center justify-center text-[#292722] group-hover:bg-[#292722] group-hover:text-[#F8F7F4] transition-colors shrink-0">
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. Shop by Category (5 Departments) */}
      <section
        id="collections"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 border-b border-[#DED8CE]"
      >
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <p className="m-0 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-1">
              SHOP BY CATEGORY
            </p>
            <h2 className="m-0 text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#292722]">
              Explore departments
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.12em] uppercase text-[#292722] hover:text-[#6E5B82] transition-colors shrink-0"
          >
            <span>All ({PRODUCTS.length})</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {CATEGORY_TILES.map((category) => {
            const catProducts = PRODUCTS.filter(
              (p) => p.category === category.slug
            );
            const minPrice = Math.min(...catProducts.map((p) => p.priceUsd));
            return (
              <Link
                key={category.slug}
                to={`/shop?category=${encodeURIComponent(category.slug)}`}
                className="group block border border-[#DED8CE] bg-[#FFFFFF] hover:border-[#292722] transition-colors"
              >
                <div
                  className={`relative aspect-square overflow-hidden ${category.toneClass}`}
                >
                  <SmartImage
                    src={category.image}
                    alt={`${category.name} department`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-2 left-2 bg-[#F8F7F4]/95 px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] text-[#292722] border border-[#DED8CE]">
                    {catProducts.length} Items
                  </span>
                </div>
                <div className="p-3 sm:p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="m-0 text-xs sm:text-sm font-medium text-[#292722] truncate">
                      {category.name}
                    </h3>
                    <p className="m-0 text-[11px] sm:text-xs text-[#5C574E] mt-0.5 tabular-nums">
                      From {formatUsd(minPrice)}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-[#5C574E] group-hover:text-[#292722] shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* C. Interactive Product Shelf — 2-col on Phone, 4-col on Desktop */}
      <section className="bg-[#EFECE6]/45 border-b border-[#DED8CE]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-10 sm:py-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="px-1 sm:px-0">
              <p className="m-0 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-1">
                IN STOCK · PRICED IN USD
              </p>
              <h2 className="m-0 text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#292722]">
                Shop trending merchandise
              </h2>
            </div>

            {/* Category Tabs — horizontal scroll on mobile */}
            <div
              role="tablist"
              aria-label="Filter trending products by category"
              className="flex overflow-x-auto pb-1 -mx-3 px-4 sm:mx-0 sm:px-0 sm:flex-wrap gap-2 no-scrollbar"
            >
              {(["Featured", ...ACTIVE_CATEGORIES] as const).map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 min-h-[40px] px-3.5 py-2 text-[11px] font-semibold tracking-[0.1em] uppercase border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#292722] text-[#F8F7F4] border-[#292722]"
                        : "bg-[#FFFFFF] text-[#292722] border-[#DED8CE] hover:border-[#292722]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {shelfProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 sm:mt-10 text-center">
            <LinkButton
              to={
                activeTab === "Featured"
                  ? "/shop"
                  : `/shop?category=${encodeURIComponent(activeTab)}`
              }
              variant="secondary"
              size="lg"
            >
              <span>
                {activeTab === "Featured"
                  ? `View All Products (${PRODUCTS.length})`
                  : `Shop All ${activeTab}`}
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </section>

      {/* D. Gift Sets & Bundle Promo Banner */}
      <section className="bg-[#E8E1EE] border-b border-[#DED8CE]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 grid grid-cols-2 min-h-[240px] sm:min-h-[360px] lg:min-h-[440px]">
            <div className="relative overflow-hidden bg-[#FFFFFF]">
              <SmartImage
                src={SITE_CONFIG.promoBanner.image}
                alt="Woopme BTS 8-product ARMY gift kit"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden bg-[#EFECE6] border-l border-[#DED8CE]">
              <SmartImage
                src={SITE_CONFIG.promoBanner.secondaryImage}
                alt="Kim Taehyung Zeroid 7-piece K-beauty skincare bundle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 px-5 sm:px-10 lg:px-12 py-9 sm:py-12 lg:py-14 flex flex-col justify-center items-start space-y-4">
            <p className="m-0 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82]">
              {SITE_CONFIG.promoBanner.eyebrow}
            </p>
            <h2 className="m-0 text-2xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.08] text-[#292722]">
              {SITE_CONFIG.promoBanner.headline}
              <br />
              <em className="font-editorial italic font-medium text-[#292722]">
                {SITE_CONFIG.promoBanner.headlineEmphasis}
              </em>
            </h2>
            <p className="m-0 text-sm text-[#46423A] leading-relaxed max-w-md">
              {SITE_CONFIG.promoBanner.body}
            </p>
            <div className="pt-1">
              <LinkButton
                to={SITE_CONFIG.promoBanner.ctaHref}
                variant="primary"
                size="lg"
              >
                <span>{SITE_CONFIG.promoBanner.ctaLabel}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* E. Global Store Guarantees Strip */}
      <section className="border-b border-[#DED8CE] bg-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-7 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <div className="flex items-start gap-3">
            <Globe
              size={20}
              className="text-[#6E5B82] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#292722]">
                Free Shipping $50+
              </h3>
              <p className="m-0 text-xs text-[#5C574E] mt-0.5">
                Tracked worldwide air delivery.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <RefreshCw
              size={20}
              className="text-[#6E5B82] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#292722]">
                14-Day Size Exchange
              </h3>
              <p className="m-0 text-xs text-[#5C574E] mt-0.5">
                Easy apparel fit exchanges.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={20}
              className="text-[#6E5B82] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#292722]">
                Cards, PayPal & Wallets
              </h3>
              <p className="m-0 text-xs text-[#5C574E] mt-0.5">
                Checkout securely in USD.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Package
              size={20}
              className="text-[#6E5B82] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="m-0 text-xs font-semibold uppercase tracking-[0.1em] text-[#292722]">
                Collector-Safe Packing
              </h3>
              <p className="m-0 text-xs text-[#5C574E] mt-0.5">
                Cushioned boxes for albums & lights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* F. Restock & Drop Alerts Newsletter */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="max-w-xl mx-auto text-center space-y-3.5">
          <p className="m-0 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82]">
            {SITE_CONFIG.newsletter.eyebrow}
          </p>
          <h2 className="m-0 text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-tight text-[#292722]">
            {SITE_CONFIG.newsletter.headline}{" "}
            <em className="font-editorial italic font-medium text-[#6E5B82]">
              {SITE_CONFIG.newsletter.headlineEmphasis}
            </em>
          </h2>

          <form
            noValidate
            onSubmit={handleNewsletterSubmit}
            className="pt-2 text-left space-y-2"
          >
            <label
              htmlFor="newsletter-email"
              className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#292722]"
            >
              Email Address
            </label>
            <span id="newsletter-hint" className="block text-xs text-[#5C574E]">
              Format: name@example.com
            </span>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                required
                value={email}
                onChange={(e) => {
                  const next = e.target.value;
                  setEmail(next);
                  if (emailError && !validateEmail(next)) {
                    setEmailError(null);
                  }
                }}
                onBlur={() => {
                  setEmailTouched(true);
                  if (email.trim().length > 0) {
                    setEmailError(validateEmail(email));
                  }
                }}
                aria-invalid={emailError ? "true" : "false"}
                aria-describedby={
                  emailError
                    ? "newsletter-hint newsletter-error"
                    : "newsletter-hint"
                }
                placeholder="you@example.com"
                className={`wb-input flex-1 min-w-0 ${
                  emailError && emailTouched ? "wb-invalid" : ""
                }`}
              />
              <button
                type="submit"
                className="min-h-[48px] px-7 bg-[#292722] text-[#F8F7F4] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#3A3730] transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <span>Notify Me</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>

            {emailError && (
              <p
                id="newsletter-error"
                role="alert"
                className="m-0 pt-1 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
              >
                <AlertCircle size={14} aria-hidden="true" />
                <span>{emailError}</span>
              </p>
            )}
          </form>

          {subscribedEmail && (
            <div
              role="status"
              className="mt-4 p-4 bg-[#E8E1EE]/80 border border-[#9380A7]/50 text-left flex items-start gap-3"
            >
              <CheckCircle2
                size={18}
                className="text-[#6E5B82] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-xs sm:text-sm text-[#292722] leading-relaxed">
                <p className="m-0 font-semibold">
                  You&apos;re on the list ({subscribedEmail}).
                </p>
                <p className="m-0 text-[#5C574E] mt-0.5">
                  We&apos;ll notify you when new drops and restocks go live.
                </p>
              </div>
            </div>
          )}

          <p className="m-0 text-xs text-[#5C574E] pt-1">
            {SITE_CONFIG.newsletter.note}
          </p>
        </div>
      </section>
    </>
  );
}
