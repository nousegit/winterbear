import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
  Zap,
} from "lucide-react";
import { useCartStore } from "../../store/cartStore";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";
import {
  formatUsd,
  getDiscountPercent,
  getVariantPricing,
} from "../../utils/format";
import { Button } from "../common/Button";
import { SmartImage } from "../common/SmartImage";

export function QuickViewDialog() {
  const navigate = useNavigate();
  const product = useUiStore((state) => state.quickViewProduct);
  const closeQuickView = useUiStore((state) => state.closeQuickView);
  const showToast = useUiStore((state) => state.showToast);

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const wishlistIds = useWishlistStore((state) => state.productIds);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeImage, setActiveImage] = useState("");
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      setActiveImage(product.mainImage);
      setSelectedSize(product.variants?.sizes?.[0]?.label);
      setSelectedColor(product.variants?.colors?.[0]?.label);
      setQuantity(1);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        closeQuickView();
      }
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [closeQuickView]);

  const isWishlisted = product ? wishlistIds.includes(product.id) : false;

  const { priceUsd, compareAtPriceUsd } = product
    ? getVariantPricing(product, selectedSize, selectedColor)
    : { priceUsd: 0, compareAtPriceUsd: undefined };
  const discountPct = getDiscountPercent(priceUsd, compareAtPriceUsd);

  const gallery = product
    ? Array.from(
        new Set([
          product.mainImage,
          ...product.galleryImages,
          ...(product.variants?.colors?.map((c) => c.image) ?? []),
        ])
      )
    : [];

  const activeIndex = Math.max(0, gallery.indexOf(activeImage));

  const cycleImage = (delta: number) => {
    if (gallery.length <= 1) return;
    const nextIdx = (activeIndex + delta + gallery.length) % gallery.length;
    setActiveImage(gallery[nextIdx]);
  };

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, {
      quantity,
      selectedSize,
      selectedColor,
    });
    const config = [selectedColor, selectedSize].filter(Boolean).join(" · ");
    showToast(
      `Added ${quantity} × "${product.name}"${config ? ` (${config})` : ""} to your bag.`
    );
    closeQuickView();
  };

  const handleBuyNow = () => {
    if (!product) return;
    addItem(product, {
      quantity,
      selectedSize,
      selectedColor,
    });
    closeQuickView();
    navigate("/checkout");
  };

  return (
    <dialog
      ref={dialogRef}
      className="wb-dialog"
      aria-labelledby="quick-view-title"
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={closeQuickView}
    >
      {product && (
        <div className="grid grid-cols-1 md:grid-cols-2 w-full">
          {/* Top/Left Media — compact aspect on mobile so controls show cleanly */}
          <div className="bg-[#EFECE6] p-3 sm:p-6 flex flex-col gap-2.5 sm:gap-3">
            <div className="flex items-center justify-between md:hidden">
              <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6E5B82]">
                {product.category}
              </span>
              <button
                type="button"
                aria-label="Close quick view"
                onClick={closeQuickView}
                className="inline-flex items-center justify-center w-9 h-9 text-[#292722] hover:bg-[#DED8CE]/40 cursor-pointer"
              >
                <X size={19} aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-square max-h-[260px] md:max-h-none md:aspect-[4/5] bg-[#FFFFFF] overflow-hidden border border-[#DED8CE] mx-auto w-full">
              <SmartImage
                src={activeImage || product.mainImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => cycleImage(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#F8F7F4]/90 border border-[#DED8CE] flex items-center justify-center text-[#292722] hover:bg-[#FFFFFF] cursor-pointer"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => cycleImage(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#F8F7F4]/90 border border-[#DED8CE] flex items-center justify-center text-[#292722] hover:bg-[#FFFFFF] cursor-pointer"
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#292722]/85 text-[#F8F7F4] text-[10px] font-semibold tracking-wider">
                    {activeIndex + 1} / {gallery.length}
                  </span>
                </>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {gallery.map((img, index) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    aria-label={`View gallery image ${index + 1} for ${product.name}`}
                    className={`w-12 h-14 sm:w-14 sm:h-16 shrink-0 overflow-hidden border transition-colors cursor-pointer ${
                      activeImage === img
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
                ))}
              </div>
            )}
          </div>

          {/* Right Info */}
          <div className="p-4 sm:p-7 flex flex-col justify-between gap-4 overflow-y-auto">
            <div className="space-y-3.5">
              <div className="hidden md:flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6E5B82]">
                    {product.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#5C574E]">
                    <Star
                      size={12}
                      className="text-[#C7932B] fill-[#C7932B]"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-[#292722]">
                      {product.rating.toFixed(1)}
                    </span>
                    <span>({product.reviewCount})</span>
                  </span>
                </div>
                <button
                  type="button"
                  autoFocus
                  aria-label="Close quick view"
                  onClick={closeQuickView}
                  className="inline-flex items-center justify-center w-9 h-9 -mt-2 -mr-2 text-[#292722] hover:bg-[#EFECE6] transition-colors cursor-pointer"
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>

              <h1
                id="quick-view-title"
                className="text-lg sm:text-2xl font-medium text-[#292722] leading-snug m-0"
              >
                {product.name}
              </h1>

              <div className="pb-3 border-b border-[#DED8CE] space-y-1">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-xl sm:text-2xl font-bold text-[#292722] tabular-nums">
                    {formatUsd(priceUsd)}
                  </span>
                  {compareAtPriceUsd && compareAtPriceUsd > priceUsd && (
                    <span className="text-sm line-through text-[#7B746B] tabular-nums">
                      {formatUsd(compareAtPriceUsd)}
                    </span>
                  )}
                  {discountPct && (
                    <span className="px-2 py-0.5 bg-[#E8E1EE] text-[#292722] text-[10px] font-semibold uppercase tracking-wider">
                      Save {discountPct}%
                    </span>
                  )}
                </div>
                <p className="m-0 text-xs text-[#2A6B53] font-medium">
                  In stock · Worldwide tracked shipping
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#5C574E] leading-relaxed m-0">
                {product.shortDescription}
              </p>

              {/* Color Variants */}
              {product.variants?.colors && product.variants.colors.length > 0 && (
                <div className="space-y-2 pt-0.5">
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
                          onClick={() => {
                            setSelectedColor(color.label);
                            setActiveImage(color.image);
                          }}
                          aria-pressed={active}
                          aria-label={`Select color ${color.label}`}
                          className={`inline-flex items-center gap-2 min-h-[36px] px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                            active
                              ? "border-[#292722] bg-[#E8E1EE]/75 font-semibold"
                              : "border-[#DED8CE] bg-[#F8F7F4] hover:border-[#292722]"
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
                <div className="space-y-2 pt-0.5">
                  <p className="m-0 text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]">
                    {product.variants.sizeLabel ?? "Size"}:{" "}
                    <span className="font-normal text-[#5C574E]">
                      {selectedSize}
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.sizes.map((size) => {
                      const active = selectedSize === size.label;
                      return (
                        <button
                          key={size.label}
                          type="button"
                          onClick={() => setSelectedSize(size.label)}
                          aria-pressed={active}
                          className={`min-w-[44px] min-h-[38px] px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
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
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#DED8CE]">
              <div className="flex items-center gap-2.5">
                <div
                  role="group"
                  aria-label="Quantity"
                  className="inline-flex items-center border border-[#DED8CE] bg-[#FFFFFF]"
                >
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-11 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] disabled:opacity-35 cursor-pointer"
                  >
                    <Minus size={14} aria-hidden="true" />
                  </button>
                  <span className="min-w-[34px] text-center text-sm font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-11 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
                  >
                    <Plus size={14} aria-hidden="true" />
                  </button>
                </div>

                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag size={16} aria-hidden="true" />
                  <span>Add · {formatUsd(priceUsd * quantity)}</span>
                </Button>

                <Button
                  variant="ghost"
                  aria-pressed={isWishlisted}
                  aria-label={
                    isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  onClick={() => {
                    const added = toggleWishlist(product.id);
                    showToast(
                      added
                        ? `Saved "${product.name}" to your wishlist.`
                        : `Removed "${product.name}" from your wishlist.`
                    );
                  }}
                >
                  <Heart
                    size={16}
                    fill={isWishlisted ? "currentColor" : "none"}
                    className={isWishlisted ? "text-[#9380A7]" : ""}
                    aria-hidden="true"
                  />
                </Button>
              </div>

              <Button
                variant="lavender"
                size="md"
                className="w-full"
                onClick={handleBuyNow}
              >
                <Zap size={15} aria-hidden="true" />
                <span>Buy Now</span>
              </Button>

              <Link
                to={`/product/${product.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#292722] hover:text-[#6E5B82] transition-colors py-1"
              >
                <span>View Full Product Details</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
