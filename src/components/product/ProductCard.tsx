import { useState } from "react";
import { Check, Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/store";
import { useCartStore } from "../../store/cartStore";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";
import {
  formatUsd,
  getDiscountPercent,
  getVariantPricing,
} from "../../utils/format";
import { SmartImage } from "../common/SmartImage";

interface ProductCardProps {
  product: Product;
  badgeText?: string;
  layout?: "grid" | "list";
}

export function ProductCard({
  product,
  badgeText,
  layout = "grid",
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistIds = useWishlistStore((state) => state.productIds);
  const showToast = useUiStore((state) => state.showToast);
  const openQuickView = useUiStore((state) => state.openQuickView);

  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.variants?.colors?.[0]?.label
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.variants?.sizes?.[0]?.label
  );
  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const isWishlisted = wishlistIds.includes(product.id);
  const colors = product.variants?.colors ?? [];
  const sizes = product.variants?.sizes ?? [];

  const activeColorObj = colors.find((c) => c.label === selectedColor);
  const primaryImage = activeColorObj?.image ?? product.mainImage;
  const hoverImage =
    !activeColorObj && product.galleryImages.length > 1
      ? product.galleryImages[1]
      : activeColorObj && product.galleryImages.find((g) => g !== primaryImage);

  const displayImage = isHovered && hoverImage ? hoverImage : primaryImage;

  const { priceUsd, compareAtPriceUsd } = getVariantPricing(
    product,
    selectedSize,
    selectedColor
  );
  const discountPct = getDiscountPercent(priceUsd, compareAtPriceUsd);
  const badge =
    badgeText ?? (discountPct ? `${discountPct}% Off` : product.badge);

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `Saved "${product.name}" to your wishlist.`
        : `Removed "${product.name}" from your wishlist.`
    );
  };

  const handleAdd = () => {
    addItem(product, {
      quantity: 1,
      selectedSize,
      selectedColor,
    });
    const config = [selectedColor, selectedSize].filter(Boolean).join(" · ");
    showToast(
      `Added "${product.name}"${config ? ` (${config})` : ""} to your bag.`
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  if (layout === "list") {
    return (
      <article className="group border border-[#DED8CE] bg-[#FFFFFF] p-3.5 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
        <div
          className="relative w-full sm:w-48 aspect-[4/4.2] sm:aspect-[4/5] bg-[#EFECE6] overflow-hidden border border-[#DED8CE]/70 shrink-0"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Link
            to={`/product/${product.slug}`}
            className="block w-full h-full"
            aria-label={`View ${product.name}`}
          >
            <SmartImage
              src={displayImage}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
          {badge && (
            <span className="pointer-events-none absolute top-2.5 left-2.5 bg-[#292722] text-[#F8F7F4] px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase">
              {badge}
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between gap-3 w-full">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6E5B82]">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-[#5C574E]">
                <Star
                  size={12}
                  className="text-[#C7932B] fill-[#C7932B]"
                  aria-hidden="true"
                />
                <span className="font-medium text-[#292722]">
                  {product.rating.toFixed(1)}
                </span>
                <span>({product.reviewCount})</span>
              </span>
            </div>

            <h3 className="m-0 text-base sm:text-lg font-medium text-[#292722] leading-snug">
              <Link
                to={`/product/${product.slug}`}
                className="hover:text-[#6E5B82] transition-colors"
              >
                {product.name}
              </Link>
            </h3>

            <p className="m-0 text-xs sm:text-sm text-[#5C574E] leading-relaxed line-clamp-2">
              {product.shortDescription}
            </p>
          </div>

          {/* Variant Controls */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-1">
            {colors.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C574E]">
                  {product.variants?.colorLabel ?? "Color"}:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {colors.map((color) => {
                    const active = selectedColor === color.label;
                    return (
                      <button
                        key={color.label}
                        type="button"
                        onClick={() => setSelectedColor(color.label)}
                        aria-pressed={active}
                        aria-label={`Select ${color.label}`}
                        title={color.label}
                        className={`w-5 h-5 rounded-full border transition-transform cursor-pointer ${
                          active
                            ? "ring-2 ring-[#292722] ring-offset-1 scale-105 border-[#292722]"
                            : "border-[#292722]/25 hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.swatchHex }}
                      />
                    );
                  })}
                  {selectedColor && (
                    <span className="text-xs text-[#292722] ml-1">
                      {selectedColor}
                    </span>
                  )}
                </div>
              </div>
            )}

            {sizes.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C574E] mr-0.5">
                  {product.variants?.sizeLabel ?? "Size"}:
                </span>
                {sizes.map((size) => {
                  const active = selectedSize === size.label;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSize(size.label)}
                      aria-pressed={active}
                      className={`min-h-[30px] px-2.5 py-0.5 text-[11px] font-medium border transition-colors cursor-pointer ${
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
            )}
          </div>

          {/* Pricing + Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EFECE6]">
            <div className="flex items-baseline gap-2.5">
              <span className="text-lg font-bold text-[#292722] tabular-nums">
                {formatUsd(priceUsd)}
              </span>
              {compareAtPriceUsd && compareAtPriceUsd > priceUsd && (
                <span className="text-xs line-through text-[#7B746B] tabular-nums">
                  {formatUsd(compareAtPriceUsd)}
                </span>
              )}
              {discountPct && (
                <span className="text-[11px] font-semibold text-[#2A6B53]">
                  Save {discountPct}%
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-pressed={isWishlisted}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                className={`w-10 h-10 flex items-center justify-center border transition-colors cursor-pointer ${
                  isWishlisted
                    ? "bg-[#9380A7] border-[#9380A7] text-[#F8F7F4]"
                    : "bg-[#F8F7F4] border-[#DED8CE] text-[#292722] hover:border-[#292722]"
                }`}
              >
                <Heart
                  size={15}
                  fill={isWishlisted ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => openQuickView(product)}
                className="min-h-[40px] px-3.5 border border-[#DED8CE] bg-[#F8F7F4] text-[11px] font-semibold tracking-[0.12em] uppercase text-[#292722] hover:border-[#292722] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Eye size={14} aria-hidden="true" />
                <span>Quick View</span>
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className="min-h-[40px] px-4 sm:px-5 bg-[#292722] text-[#F8F7F4] text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-[#3A3730] inline-flex items-center gap-1.5 cursor-pointer"
              >
                {justAdded ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={14} aria-hidden="true" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Default Grid Card — tailored for both 2-col phone & 3/4-col desktop
  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#DED8CE]/80 hover:border-[#292722]/60 transition-colors min-w-0">
      <div
        className="relative aspect-[4/5] bg-[#EFECE6] overflow-hidden border-b border-[#DED8CE]/70"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <SmartImage
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {badge && (
          <span className="pointer-events-none absolute top-2 left-2 bg-[#292722] text-[#F8F7F4] px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold tracking-[0.1em] uppercase">
            {badge}
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-2 right-2 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
            isWishlisted
              ? "bg-[#9380A7] border-[#9380A7] text-[#F8F7F4]"
              : "bg-[#F8F7F4]/95 border-[#DED8CE] text-[#292722] hover:bg-[#E8E1EE]"
          }`}
        >
          <Heart
            size={14}
            fill={isWishlisted ? "currentColor" : "none"}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>

        {/* Action bar: compact icon+Add on phones, full labels on sm+ / hover on desktop */}
        <div className="absolute inset-x-0 bottom-0 flex border-t border-[#292722]/15 bg-[#F8F7F4]/95 backdrop-blur-sm [@media(hover:hover)]:lg:translate-y-full [@media(hover:hover)]:lg:group-hover:translate-y-0 [@media(hover:hover)]:lg:group-focus-within:translate-y-0 transition-transform duration-200">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="min-h-[38px] sm:min-h-[40px] px-2.5 sm:flex-1 text-[10px] font-semibold tracking-[0.1em] uppercase text-[#292722] hover:bg-[#E8E1EE] transition-colors inline-flex items-center justify-center gap-1.5 border-r border-[#DED8CE] cursor-pointer"
          >
            <Eye size={14} aria-hidden="true" />
            <span className="hidden sm:inline">Quick View</span>
          </button>
          <button
            type="button"
            onClick={handleAdd}
            className="flex-1 min-h-[38px] sm:min-h-[40px] px-2 text-[10px] font-semibold tracking-[0.1em] uppercase bg-[#292722] text-[#F8F7F4] hover:bg-[#3A3730] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check size={13} aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={13} aria-hidden="true" />
                <span>
                  Add<span className="hidden sm:inline"> to Bag</span>
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Info + Variant Selectors */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-1.5">
            <p className="m-0 text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] uppercase text-[#6E5B82] truncate">
              {product.category}
            </p>
            <span className="inline-flex items-center gap-0.5 text-[10px] sm:text-[11px] text-[#5C574E] shrink-0">
              <Star
                size={10}
                className="text-[#C7932B] fill-[#C7932B]"
                aria-hidden="true"
              />
              <span className="font-medium text-[#292722]">
                {product.rating.toFixed(1)}
              </span>
            </span>
          </div>

          <h3 className="m-0 text-xs sm:text-sm font-medium text-[#292722] leading-snug line-clamp-2 min-h-[2.1rem] sm:min-h-[2.4rem]">
            <Link
              to={`/product/${product.slug}`}
              className="hover:text-[#6E5B82] transition-colors"
            >
              {product.name}
            </Link>
          </h3>
        </div>

        <div className="space-y-2 pt-0.5">
          {/* Color Swatches */}
          {colors.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {colors.map((color) => {
                const active = selectedColor === color.label;
                return (
                  <button
                    key={color.label}
                    type="button"
                    onClick={() => setSelectedColor(color.label)}
                    aria-pressed={active}
                    aria-label={`${product.name} color ${color.label}`}
                    title={color.label}
                    className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                      active
                        ? "ring-2 ring-[#292722] ring-offset-1 scale-105 border-[#292722]"
                        : "border-[#292722]/30 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.swatchHex }}
                  />
                );
              })}
              <span className="hidden sm:inline text-[10px] text-[#5C574E] ml-0.5 truncate max-w-[100px]">
                {selectedColor}
              </span>
            </div>
          )}

          {/* Compact Size / Edition Selector */}
          {sizes.length > 1 && (
            <div
              className="flex flex-wrap gap-1"
              role="group"
              aria-label={`Select ${product.variants?.sizeLabel ?? "size"} for ${product.name}`}
            >
              {sizes.slice(0, 4).map((size) => {
                const active = selectedSize === size.label;
                return (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setSelectedSize(size.label)}
                    aria-pressed={active}
                    className={`min-h-[24px] px-1.5 py-0.5 text-[10px] font-medium border transition-colors cursor-pointer ${
                      active
                        ? "bg-[#292722] text-[#F8F7F4] border-[#292722]"
                        : "bg-[#F8F7F4] text-[#292722] border-[#DED8CE] hover:border-[#292722]"
                    }`}
                  >
                    {size.label}
                  </button>
                );
              })}
              {sizes.length > 4 && (
                <Link
                  to={`/product/${product.slug}`}
                  className="min-h-[24px] px-1.5 py-0.5 text-[10px] font-medium border border-[#DED8CE] bg-[#EFECE6] text-[#5C574E] hover:text-[#292722] inline-flex items-center"
                >
                  +{sizes.length - 4}
                </Link>
              )}
            </div>
          )}

          {/* Price Row */}
          <div className="flex flex-wrap items-baseline justify-between gap-1.5 pt-1.5 border-t border-[#EFECE6]">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-bold text-[#292722] tabular-nums">
                {formatUsd(priceUsd)}
              </span>
              {compareAtPriceUsd && compareAtPriceUsd > priceUsd && (
                <span className="text-[11px] line-through text-[#7B746B] tabular-nums">
                  {formatUsd(compareAtPriceUsd)}
                </span>
              )}
            </div>
            {sizes.length === 1 && (
              <span className="hidden sm:inline text-[10px] text-[#5C574E] truncate max-w-[110px]">
                {sizes[0].label}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
