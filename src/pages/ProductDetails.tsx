import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Globe,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
  Zap,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "../data/products";
import { useCartStore } from "../store/cartStore";
import { useUiStore } from "../store/uiStore";
import { useWishlistStore } from "../store/wishlistStore";
import {
  FREE_SHIPPING_THRESHOLD_USD,
  STANDARD_SHIPPING_USD,
  formatUsd,
  getDiscountPercent,
  getVariantPricing,
} from "../utils/format";
import { Button, LinkButton } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageMeta } from "../components/common/PageMeta";
import { SmartImage } from "../components/common/SmartImage";
import { ProductCard } from "../components/product/ProductCard";

const APPAREL_SIZE_CHART = [
  { size: "XS", chestIn: "36", lengthIn: "25.5", shoulderIn: "17.5" },
  { size: "S", chestIn: "38", lengthIn: "26.5", shoulderIn: "18.5" },
  { size: "M", chestIn: "40", lengthIn: "27.5", shoulderIn: "19.5" },
  { size: "L", chestIn: "42", lengthIn: "28.5", shoulderIn: "20.5" },
  { size: "XL", chestIn: "44", lengthIn: "29.5", shoulderIn: "21.5" },
  { size: "XXL", chestIn: "46", lengthIn: "30.5", shoulderIn: "22.5" },
  { size: "XXXL", chestIn: "48", lengthIn: "31.5", shoulderIn: "23.5" },
];

export function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistIds = useWishlistStore((state) => state.productIds);
  const showToast = useUiStore((state) => state.showToast);

  const [activeImage, setActiveImage] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState<number>(1);
  const [addedJustNow, setAddedJustNow] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState<boolean>(false);

  const lightboxRef = useRef<HTMLDialogElement>(null);
  const sizeGuideRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!product) return;
    setActiveImage(product.mainImage);
    setSelectedSize(product.variants?.sizes?.[0]?.label);
    setSelectedColor(product.variants?.colors?.[0]?.label);
    setQuantity(1);
    setAddedJustNow(false);
    setLightboxOpen(false);
    setSizeGuideOpen(false);
  }, [product]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (lightboxOpen && !dialog.open) dialog.showModal();
    else if (!lightboxOpen && dialog.open) dialog.close();
  }, [lightboxOpen]);

  useEffect(() => {
    const dialog = sizeGuideRef.current;
    if (!dialog) return;
    if (sizeGuideOpen && !dialog.open) dialog.showModal();
    else if (!sizeGuideOpen && dialog.open) dialog.close();
  }, [sizeGuideOpen]);

  if (!product) {
    return (
      <>
        <PageMeta title="Product Not Found | WINTERBEAR" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20">
          <EmptyState
            eyebrow="404 · Not Found"
            title="This product could not be found"
            description="It may have moved or sold out. Explore all currently available items in our store."
            action={
              <LinkButton to="/shop" variant="primary">
                Return to Shop
              </LinkButton>
            }
          />
        </div>
      </>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const relatedProducts = getRelatedProducts(product, 4);

  const gallery = Array.from(
    new Set([
      product.mainImage,
      ...product.galleryImages,
      ...(product.variants?.colors?.map((c) => c.image) ?? []),
    ])
  );
  const activeIdx = Math.max(
    0,
    gallery.indexOf(activeImage || product.mainImage)
  );

  const cycleImage = (delta: number) => {
    if (gallery.length <= 1) return;
    const nextIdx = (activeIdx + delta + gallery.length) % gallery.length;
    setActiveImage(gallery[nextIdx]);
  };

  const { priceUsd, compareAtPriceUsd } = getVariantPricing(
    product,
    selectedSize,
    selectedColor
  );
  const discountPct = getDiscountPercent(priceUsd, compareAtPriceUsd);
  const lineTotalUsd = priceUsd * quantity;
  const isApparel = product.category === "Apparel";

  const handleAddToCart = () => {
    addItem(product, {
      quantity,
      selectedSize,
      selectedColor,
    });
    setAddedJustNow(true);
    const configSummary = [selectedColor, selectedSize]
      .filter(Boolean)
      .join(" · ");
    showToast(
      `Added ${quantity} × "${product.name}"${
        configSummary ? ` (${configSummary})` : ""
      } to your bag.`
    );
  };

  const handleBuyNow = () => {
    addItem(product, {
      quantity,
      selectedSize,
      selectedColor,
    });
    navigate("/checkout");
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `Saved "${product.name}" to your wishlist.`
        : `Removed "${product.name}" from your wishlist.`
    );
  };

  return (
    <>
      <PageMeta
        title={`${product.name} | WINTERBEAR`}
        description={product.shortDescription}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-24 lg:py-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#5C574E] mb-5 sm:mb-6"
        >
          <Link to="/" className="hover:text-[#292722]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="hover:text-[#292722]">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#292722]"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#292722] font-medium truncate max-w-[200px] sm:max-w-[320px]">
            {product.name}
          </span>
        </nav>

        {/* Product Primary Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* Gallery Column */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative aspect-square sm:aspect-[4/5] bg-[#FFFFFF] border border-[#DED8CE] overflow-hidden group">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Open full-screen view for ${product.name}`}
                className="block w-full h-full cursor-zoom-in border-0 p-0 bg-transparent"
              >
                <SmartImage
                  src={activeImage || product.mainImage}
                  alt={product.name}
                  priority
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>

              {discountPct && (
                <span className="pointer-events-none absolute top-3 left-3 bg-[#292722] text-[#F8F7F4] px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase">
                  Save {discountPct}%
                </span>
              )}

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Zoom image"
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 bg-[#F8F7F4]/95 border border-[#DED8CE] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] text-[#292722] hover:bg-[#FFFFFF] cursor-pointer"
              >
                <Expand size={13} aria-hidden="true" />
                <span>Zoom</span>
              </button>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => cycleImage(-1)}
                    aria-label="Previous product image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F8F7F4]/95 border border-[#DED8CE] flex items-center justify-center text-[#292722] hover:bg-[#FFFFFF] cursor-pointer"
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleImage(1)}
                    aria-label="Next product image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F8F7F4]/95 border border-[#DED8CE] flex items-center justify-center text-[#292722] hover:bg-[#FFFFFF] cursor-pointer"
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                  <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 bg-[#292722]/85 text-[#F8F7F4] text-[11px] font-semibold tracking-wider">
                    {activeIdx + 1} / {gallery.length}
                  </span>
                </>
              )}
            </div>

            {gallery.length > 1 && (
              <div
                className="flex sm:grid sm:grid-cols-6 gap-2.5 overflow-x-auto pb-1 no-scrollbar"
                role="group"
                aria-label="Product image thumbnails"
              >
                {gallery.map((img, idx) => {
                  const active = (activeImage || product.mainImage) === img;
                  return (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      aria-pressed={active}
                      aria-label={`View image ${idx + 1} of ${gallery.length}`}
                      className={`w-16 sm:w-auto aspect-[4/5] shrink-0 bg-[#FFFFFF] overflow-hidden border transition-all cursor-pointer ${
                        active
                          ? "border-[#292722] ring-2 ring-[#292722]"
                          : "border-[#DED8CE] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <SmartImage
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Buy Box Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5 bg-[#FFFFFF] border border-[#DED8CE] p-5 sm:p-7">
            <div className="space-y-2.5 pb-4 border-b border-[#DED8CE]">
              <div className="flex items-center justify-between gap-4">
                <Link
                  to={`/shop?category=${encodeURIComponent(product.category)}`}
                  className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E5B82] hover:underline"
                >
                  {product.category}
                </Link>
                <span className="inline-flex items-center gap-1 text-xs text-[#5C574E]">
                  <Star
                    size={13}
                    className="text-[#C7932B] fill-[#C7932B]"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#292722]">
                    {product.rating.toFixed(1)}
                  </span>
                  <span>({product.reviewCount} reviews)</span>
                </span>
              </div>

              <h1 className="m-0 text-xl sm:text-3xl font-medium tracking-[-0.02em] leading-snug text-[#292722]">
                {product.name}
              </h1>

              {/* Price & Savings */}
              <div className="pt-1 space-y-1">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-bold text-[#292722] tabular-nums">
                    {formatUsd(priceUsd)}
                  </span>
                  {compareAtPriceUsd && compareAtPriceUsd > priceUsd && (
                    <span className="text-base line-through text-[#7B746B] tabular-nums">
                      {formatUsd(compareAtPriceUsd)}
                    </span>
                  )}
                  {discountPct && (
                    <span className="px-2 py-0.5 bg-[#E8E1EE] text-[#292722] text-xs font-semibold">
                      Save {formatUsd((compareAtPriceUsd ?? 0) - priceUsd)} (
                      {discountPct}% OFF)
                    </span>
                  )}
                </div>
                <p className="m-0 text-xs text-[#2A6B53] font-medium">
                  In stock · Ships worldwide · SKU: {product.sku}
                </p>
              </div>
            </div>

            <p className="m-0 text-sm text-[#46423A] leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Color Variants */}
            {product.variants?.colors && product.variants.colors.length > 0 && (
              <div className="space-y-2">
                <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]">
                  {product.variants.colorLabel ?? "Color"}:{" "}
                  <span className="font-normal text-[#5C574E]">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.colors.map((color) => {
                    const active = selectedColor === color.label;
                    return (
                      <button
                        key={color.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedColor(color.label);
                          setActiveImage(color.image);
                        }}
                        className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                          active
                            ? "border-[#292722] bg-[#E8E1EE] font-semibold text-[#292722]"
                            : "border-[#DED8CE] bg-[#F8F7F4] text-[#292722] hover:border-[#292722]"
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#292722]/25 shrink-0"
                          style={{ backgroundColor: color.swatchHex }}
                          aria-hidden="true"
                        />
                        <span>{color.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Variants */}
            {product.variants?.sizes && product.variants.sizes.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]">
                    {product.variants.sizeLabel ?? "Size"}:{" "}
                    <span className="font-normal text-[#5C574E]">
                      {selectedSize}
                    </span>
                  </p>
                  {isApparel && (
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="inline-flex items-center gap-1 min-h-[32px] text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E5B82] hover:underline cursor-pointer"
                    >
                      <Ruler size={13} aria-hidden="true" />
                      <span>Size Guide</span>
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.sizes.map((size) => {
                    const active = selectedSize === size.label;
                    return (
                      <button
                        key={size.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedSize(size.label)}
                        className={`min-w-[46px] min-h-[42px] px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#292722] text-[#F8F7F4] border-[#292722]"
                            : "bg-[#F8F7F4] text-[#292722] border-[#DED8CE] hover:border-[#292722]"
                        }`}
                      >
                        {size.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Primary CTAs */}
            <div className="space-y-3 pt-3 border-t border-[#DED8CE]">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div
                  role="group"
                  aria-label="Quantity"
                  className="inline-flex items-center border border-[#DED8CE] bg-[#F8F7F4]"
                >
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus size={14} aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-[36px] text-center text-sm font-semibold text-[#292722]"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
                  >
                    <Plus size={14} aria-hidden="true" />
                  </button>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToCart}
                >
                  {addedJustNow ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>Added · {formatUsd(lineTotalUsd)}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={16} aria-hidden="true" />
                      <span>Add to Bag · {formatUsd(lineTotalUsd)}</span>
                    </>
                  )}
                </Button>

                <Button
                  variant={isWishlisted ? "lavender" : "ghost"}
                  size="lg"
                  aria-pressed={isWishlisted}
                  aria-label={
                    isWishlisted ? "Saved to wishlist" : "Save to wishlist"
                  }
                  onClick={handleToggleWishlist}
                >
                  <Heart
                    size={16}
                    fill={isWishlisted ? "currentColor" : "none"}
                    className={isWishlisted ? "text-[#6E5B82]" : ""}
                    aria-hidden="true"
                  />
                </Button>
              </div>

              <Button
                variant="lavender"
                size="lg"
                className="w-full"
                onClick={handleBuyNow}
              >
                <Zap size={16} aria-hidden="true" />
                <span>Buy Now · {formatUsd(lineTotalUsd)}</span>
              </Button>

              {addedJustNow && (
                <div className="flex items-center justify-between gap-4 p-3 bg-[#E8E1EE]/75 border border-[#9380A7]/40 text-xs">
                  <span className="text-[#292722]">
                    Added to your shopping bag.
                  </span>
                  <Link
                    to="/cart"
                    className="font-semibold uppercase tracking-[0.12em] text-[#292722] underline shrink-0"
                  >
                    View Bag
                  </Link>
                </div>
              )}
            </div>

            {/* Shipping Assurance */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-[#F8F7F4] border border-[#DED8CE] text-xs">
              <div className="flex items-start gap-2">
                <Globe
                  size={15}
                  className="text-[#6E5B82] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-[#292722]">
                  {lineTotalUsd >= FREE_SHIPPING_THRESHOLD_USD
                    ? "Qualifies for Free Global Shipping"
                    : `Free worldwide shipping over ${formatUsd(FREE_SHIPPING_THRESHOLD_USD)}`}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck
                  size={15}
                  className="text-[#6E5B82] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-[#292722]">
                  Visa, Mastercard, PayPal & Apple Pay
                </span>
              </div>
            </div>

            {/* Native Collapsible Specs */}
            <section
              aria-label="Product specifications"
              className="divide-y divide-[#DED8CE] border-y border-[#DED8CE]"
            >
              <details open className="py-3">
                <summary className="text-xs font-semibold uppercase tracking-[0.14em] text-[#292722] cursor-pointer list-none flex items-center justify-between min-h-[36px]">
                  <span>Description & Specifications</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <div className="pt-2.5 space-y-2 text-xs sm:text-sm text-[#46423A] leading-relaxed">
                  <p className="m-0">{product.fullDescription}</p>
                  {product.dimensionsNote && (
                    <p className="m-0 font-medium text-[#292722]">
                      Dimensions: {product.dimensionsNote}
                    </p>
                  )}
                  {product.specs && product.specs.length > 0 && (
                    <dl className="m-0 pt-2 space-y-1.5 text-xs">
                      {product.specs.map((sp) => (
                        <div key={sp.label} className="flex justify-between gap-4">
                          <dt className="text-[#5C574E] font-medium">
                            {sp.label}
                          </dt>
                          <dd className="m-0 text-[#292722] text-right">
                            {sp.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </details>

              <details className="py-3">
                <summary className="text-xs font-semibold uppercase tracking-[0.14em] text-[#292722] cursor-pointer list-none flex items-center justify-between min-h-[36px]">
                  <span>Worldwide Shipping & 14-Day Exchanges</span>
                  <span aria-hidden="true">+</span>
                </summary>
                <p className="m-0 pt-2.5 text-xs text-[#5C574E] leading-relaxed">
                  Dispatched within 24–48 hours in protective packaging. Free
                  tracked international shipping on orders $50+, or{" "}
                  {formatUsd(STANDARD_SHIPPING_USD)} flat standard delivery.
                  Unworn apparel sizes may be exchanged within 14 days of
                  delivery.
                </p>
              </details>
            </section>

            <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#5C574E] hover:text-[#292722]"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Back to Shop</span>
              </Link>
              <div className="flex flex-wrap gap-1.5">
                {product.tags.slice(0, 3).map((tag) => (
                  <Link
                    key={tag}
                    to={`/shop?q=${encodeURIComponent(tag)}`}
                    className="px-2 py-0.5 bg-[#EFECE6] text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C574E] hover:text-[#292722]"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products — 2-col on phone, 4-col on desktop */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#DED8CE]">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="m-0 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-1">
                  CUSTOMERS ALSO BOUGHT
                </p>
                <h2 className="m-0 text-xl sm:text-3xl font-medium tracking-[-0.02em] text-[#292722]">
                  Complete your collection
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-xs font-semibold tracking-[0.14em] uppercase text-[#292722] hover:text-[#6E5B82] shrink-0"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Bottom Purchase Bar */}
      <div
        className="lg:hidden fixed inset-x-0 bottom-0 z-20 bg-[#F8F7F4]/95 backdrop-blur-md border-t border-[#DED8CE] px-4 pt-2.5 flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(41,39,34,0.08)]"
        style={{
          paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
          paddingLeft: "max(1rem, env(safe-area-inset-left, 0px))",
          paddingRight: "max(1rem, env(safe-area-inset-right, 0px))",
        }}
      >
        <div className="min-w-0">
          <p className="m-0 text-base font-bold text-[#292722] tabular-nums leading-tight">
            {formatUsd(lineTotalUsd)}
          </p>
          <p className="m-0 text-[11px] text-[#5C574E] truncate">
            {[selectedColor, selectedSize].filter(Boolean).join(" · ") ||
              product.category}
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={handleAddToCart}
          className="shrink-0"
        >
          <ShoppingBag size={15} aria-hidden="true" />
          <span>{addedJustNow ? "Added" : "Add to Bag"}</span>
        </Button>
      </div>

      {/* Fullscreen Image Lightbox (<dialog>) */}
      <dialog
        ref={lightboxRef}
        aria-label={`Image zoom gallery for ${product.name}`}
        className="wb-lightbox"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setLightboxOpen(false)}
      >
        <div className="flex flex-col h-[min(90dvh,840px)]">
          <div className="px-4 sm:px-5 py-3 border-b border-[#3D3A33] flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-[#E8E1EE] truncate">
              {product.name} ({activeIdx + 1} / {gallery.length})
            </span>
            <button
              type="button"
              autoFocus
              aria-label="Close zoom view"
              onClick={() => setLightboxOpen(false)}
              className="w-10 h-10 inline-flex items-center justify-center text-[#F8F7F4] hover:bg-[#292722] cursor-pointer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="relative flex-1 min-h-0 flex items-center justify-center p-3 sm:p-4 bg-[#141310]">
            <SmartImage
              src={activeImage || product.mainImage}
              alt={product.name}
              className="max-h-full max-w-full object-contain"
            />
            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => cycleImage(-1)}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#292722]/90 text-[#F8F7F4] flex items-center justify-center hover:bg-[#3A3730] cursor-pointer"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleImage(1)}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#292722]/90 text-[#F8F7F4] flex items-center justify-center hover:bg-[#3A3730] cursor-pointer"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="px-4 py-3 border-t border-[#3D3A33] flex items-center justify-center gap-2 overflow-x-auto bg-[#1B1A17] no-scrollbar">
              {gallery.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  aria-label={`View image ${idx + 1}`}
                  className={`w-12 h-14 overflow-hidden border shrink-0 cursor-pointer ${
                    activeImage === img
                      ? "border-[#E8E1EE] ring-2 ring-[#9380A7]"
                      : "border-[#3D3A33] opacity-60 hover:opacity-100"
                  }`}
                >
                  <SmartImage
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>

      {/* Apparel Size Guide (<dialog>) */}
      <dialog
        ref={sizeGuideRef}
        aria-labelledby="size-guide-title"
        className="wb-dialog !max-w-lg"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setSizeGuideOpen(false)}
      >
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#DED8CE]">
            <h1
              id="size-guide-title"
              className="m-0 text-sm sm:text-base font-semibold uppercase tracking-[0.14em] text-[#292722]"
            >
              Unisex Apparel Size Guide (Inches)
            </h1>
            <button
              type="button"
              autoFocus
              aria-label="Close size guide"
              onClick={() => setSizeGuideOpen(false)}
              className="w-10 h-10 inline-flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <p className="m-0 text-xs text-[#5C574E]">
            Relaxed streetwear fit. For a snugger fit on hoodies or oversized
            tees, size down one size.
          </p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Apparel size measurements">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#DED8CE] bg-[#EFECE6]">
                  <th className="py-2.5 px-3 font-semibold text-[#292722]">Size</th>
                  <th className="py-2.5 px-3 font-semibold text-[#292722]">Chest (in)</th>
                  <th className="py-2.5 px-3 font-semibold text-[#292722]">Length (in)</th>
                  <th className="py-2.5 px-3 font-semibold text-[#292722]">Shoulder (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DED8CE]">
                {APPAREL_SIZE_CHART.map((row) => (
                  <tr key={row.size}>
                    <td className="py-2 px-3 font-semibold text-[#292722]">{row.size}</td>
                    <td className="py-2 px-3 text-[#5C574E]">{row.chestIn}&quot;</td>
                    <td className="py-2 px-3 text-[#5C574E]">{row.lengthIn}&quot;</td>
                    <td className="py-2 px-3 text-[#5C574E]">{row.shoulderIn}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </>
  );
}
