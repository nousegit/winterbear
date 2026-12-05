import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Globe, Minus, Plus, Trash2 } from "lucide-react";
import { getProductById } from "../data/products";
import { getTotalCartQuantity, useCartStore } from "../store/cartStore";
import { useUiStore } from "../store/uiStore";
import {
  FREE_SHIPPING_THRESHOLD_USD,
  STANDARD_SHIPPING_USD,
  formatUsd,
  getVariantPricing,
} from "../utils/format";
import { Button, LinkButton } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageMeta } from "../components/common/PageMeta";
import { SmartImage } from "../components/common/SmartImage";
import type { CartItem, Product } from "../types/store";

interface ResolvedCartRow {
  item: CartItem;
  product: Product;
  thumbnail: string;
  unitPriceUsd: number;
  lineTotalUsd: number;
}

export function Cart() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const showToast = useUiStore((state) => state.showToast);

  const resolvedRows: ResolvedCartRow[] = items
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      const colorMatch = product.variants?.colors?.find(
        (c) => c.label === item.selectedColor
      );
      const { priceUsd } = getVariantPricing(
        product,
        item.selectedSize,
        item.selectedColor
      );
      return {
        item,
        product,
        thumbnail: colorMatch?.image ?? product.mainImage,
        unitPriceUsd: priceUsd,
        lineTotalUsd: priceUsd * item.quantity,
      };
    })
    .filter((row): row is ResolvedCartRow => Boolean(row));

  const totalQuantity = getTotalCartQuantity(items);
  const subtotalUsd = resolvedRows.reduce(
    (sum, row) => sum + row.lineTotalUsd,
    0
  );
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_USD - subtotalUsd
  );
  const shippingUsd =
    subtotalUsd === 0 || subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD
      ? 0
      : STANDARD_SHIPPING_USD;
  const totalUsd = subtotalUsd + shippingUsd;

  return (
    <>
      <PageMeta
        title="Shopping Bag | WINTERBEAR"
        description="Review your Winterbear shopping bag in USD before checkout."
      />

      <section className="border-b border-[#DED8CE] bg-[#EFECE6]/50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="m-0 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-1.5">
              YOUR BAG · USD ($)
            </p>
            <h1 className="m-0 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#292722]">
              Shopping{" "}
              <em className="font-editorial italic font-medium text-[#6E5B82]">
                bag
              </em>
            </h1>
          </div>
          {resolvedRows.length > 0 && (
            <p className="m-0 text-xs font-semibold tracking-[0.14em] uppercase text-[#5C574E]">
              {totalQuantity} {totalQuantity === 1 ? "Item" : "Items"}
            </p>
          )}
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-14">
        {resolvedRows.length === 0 ? (
          <EmptyState
            eyebrow="Empty Bag"
            title="Your shopping bag is empty"
            description="Browse BTS lightsticks, GOLDEN hoodies, albums, backpacks, and gift sets to add items to your bag."
            action={
              <LinkButton to="/shop" variant="primary">
                <span>Start Shopping</span>
                <ArrowRight size={15} aria-hidden="true" />
              </LinkButton>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-5">
              {/* Free Worldwide Shipping Progress */}
              <div className="p-4 bg-[#FFFFFF] border border-[#DED8CE] space-y-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#292722]">
                  <Globe size={16} className="text-[#6E5B82] shrink-0" aria-hidden="true" />
                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Add <strong>{formatUsd(remainingForFreeShipping)}</strong>{" "}
                      more to unlock <strong>Free Worldwide Shipping</strong>.
                    </span>
                  ) : (
                    <span className="font-semibold text-[#2A6B53]">
                      You&apos;ve unlocked Free Worldwide Shipping!
                    </span>
                  )}
                </div>
                <div className="h-1.5 w-full bg-[#EFECE6] overflow-hidden">
                  <div
                    className="h-full bg-[#6E5B82] transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round(
                          (subtotalUsd / FREE_SHIPPING_THRESHOLD_USD) * 100
                        )
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <ul className="divide-y divide-[#DED8CE] border border-[#DED8CE] bg-[#FFFFFF] list-none p-0 m-0">
                {resolvedRows.map(
                  ({ item, product, thumbnail, unitPriceUsd, lineTotalUsd }) => (
                    <li
                      key={item.key}
                      className="p-4 sm:p-5 flex gap-4 items-start"
                    >
                      <Link
                        to={`/product/${product.slug}`}
                        className="w-20 sm:w-28 aspect-[4/5] bg-[#EFECE6] border border-[#DED8CE] overflow-hidden shrink-0"
                      >
                        <SmartImage
                          src={thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-2.5 w-full">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <p className="m-0 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#6E5B82]">
                              {product.category}
                            </p>
                            <h2 className="m-0 text-sm sm:text-base font-medium text-[#292722] leading-snug">
                              <Link
                                to={`/product/${product.slug}`}
                                className="hover:text-[#6E5B82]"
                              >
                                {product.name}
                              </Link>
                            </h2>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="m-0 text-sm sm:text-base font-bold text-[#292722] tabular-nums">
                              {formatUsd(lineTotalUsd)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="m-0 text-[11px] text-[#5C574E] tabular-nums">
                                {formatUsd(unitPriceUsd)} each
                              </p>
                            )}
                          </div>
                        </div>

                        {(item.selectedColor || item.selectedSize) && (
                          <div className="flex flex-wrap gap-1.5 text-xs text-[#5C574E]">
                            {item.selectedColor && (
                              <span className="px-2 py-0.5 bg-[#EFECE6] border border-[#DED8CE]">
                                Color: {item.selectedColor}
                              </span>
                            )}
                            {item.selectedSize && (
                              <span className="px-2 py-0.5 bg-[#EFECE6] border border-[#DED8CE]">
                                {product.variants?.sizeLabel ?? "Size"}:{" "}
                                {item.selectedSize}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                          <div
                            role="group"
                            aria-label={`Quantity controls for ${product.name}`}
                            className="inline-flex items-center border border-[#DED8CE] bg-[#F8F7F4]"
                          >
                            <button
                              type="button"
                              disabled={item.quantity <= 1}
                              onClick={() =>
                                updateQuantity(item.key, item.quantity - 1)
                              }
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="w-9 h-9 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] disabled:opacity-35 cursor-pointer"
                            >
                              <Minus size={14} aria-hidden="true" />
                            </button>
                            <span
                              aria-live="polite"
                              className="min-w-[34px] text-center text-xs font-semibold text-[#292722]"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity + 1)
                              }
                              aria-label={`Increase quantity of ${product.name}`}
                              className="w-9 h-9 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
                            >
                              <Plus size={14} aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              removeItem(item.key);
                              showToast(
                                `Removed "${product.name}" from your shopping bag.`
                              );
                            }}
                            aria-label={`Remove ${product.name} from bag`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C574E] hover:text-[#B42318] transition-colors py-1.5 cursor-pointer"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  )
                )}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#292722] hover:text-[#6E5B82]"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Continue Shopping</span>
                </Link>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    clearCart();
                    showToast("Emptied your shopping bag.");
                  }}
                >
                  Clear Bag
                </Button>
              </div>
            </div>

            {/* Order Summary */}
            <aside
              aria-label="Bag summary"
              className="lg:col-span-4 border border-[#DED8CE] bg-[#FFFFFF] p-5 sm:p-7 space-y-5 lg:sticky lg:top-24"
            >
              <h2 className="m-0 text-sm font-semibold tracking-[0.16em] uppercase text-[#292722] pb-3.5 border-b border-[#DED8CE]">
                Order Summary
              </h2>

              <dl className="space-y-3 text-sm m-0">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C574E]">
                    Subtotal ({totalQuantity} items)
                  </dt>
                  <dd className="m-0 font-semibold text-[#292722] tabular-nums">
                    {formatUsd(subtotalUsd)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C574E]">International Shipping</dt>
                  <dd className="m-0 font-medium text-[#292722] tabular-nums">
                    {shippingUsd === 0 ? (
                      <span className="text-[#2A6B53] font-semibold">Free</span>
                    ) : (
                      formatUsd(shippingUsd)
                    )}
                  </dd>
                </div>
                <div className="pt-4 border-t border-[#DED8CE] flex items-baseline justify-between gap-4">
                  <dt className="text-base font-semibold text-[#292722]">Total</dt>
                  <dd className="m-0 text-right">
                    <span className="block text-xl font-bold text-[#292722] tabular-nums">
                      {formatUsd(totalUsd)}
                    </span>
                    <span className="block text-[11px] text-[#5C574E]">
                      Charged in USD ($)
                    </span>
                  </dd>
                </div>
              </dl>

              <LinkButton
                to="/checkout"
                variant="primary"
                size="lg"
                className="w-full"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>

              <p className="m-0 text-[11px] text-center text-[#5C574E]">
                Visa, Mastercard, PayPal & Apple Pay accepted at checkout.
              </p>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
