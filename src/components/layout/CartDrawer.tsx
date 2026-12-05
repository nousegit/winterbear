import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { getProductById } from "../../data/products";
import { getTotalCartQuantity, useCartStore } from "../../store/cartStore";
import { useUiStore } from "../../store/uiStore";
import {
  FREE_SHIPPING_THRESHOLD_USD,
  STANDARD_SHIPPING_USD,
  formatUsd,
  getVariantPricing,
} from "../../utils/format";
import { Button, LinkButton } from "../common/Button";
import { SmartImage } from "../common/SmartImage";

export function CartDrawer() {
  const navigate = useNavigate();
  const isOpen = useUiStore((state) => state.cartDrawerOpen);
  const closeCartDrawer = useUiStore((state) => state.closeCartDrawer);
  const showToast = useUiStore((state) => state.showToast);

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const resolvedRows = items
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
    .filter((row): row is NonNullable<typeof row> => Boolean(row));

  const totalQuantity = getTotalCartQuantity(items);
  const subtotalUsd = resolvedRows.reduce((sum, r) => sum + r.lineTotalUsd, 0);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_USD - subtotalUsd
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotalUsd / FREE_SHIPPING_THRESHOLD_USD) * 100)
  );
  const shippingUsd =
    subtotalUsd === 0 || subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD
      ? 0
      : STANDARD_SHIPPING_USD;

  return (
    <dialog
      ref={dialogRef}
      id="cart-drawer-dialog"
      aria-labelledby="cart-drawer-title"
      className="wb-filter-drawer"
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={closeCartDrawer}
      onClick={(event) => {
        if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
          closeCartDrawer();
        }
      }}
    >
      <div ref={sheetRef} className="flex flex-col h-full bg-[#F8F7F4]">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#DED8CE] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} className="text-[#292722]" aria-hidden="true" />
            <h1
              id="cart-drawer-title"
              className="m-0 text-sm font-semibold tracking-[0.15em] uppercase text-[#292722]"
            >
              Shopping Bag ({totalQuantity})
            </h1>
          </div>
          <button
            type="button"
            autoFocus
            aria-label="Close shopping bag"
            onClick={closeCartDrawer}
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        <div className="px-5 sm:px-6 py-3 bg-[#EFECE6]/70 border-b border-[#DED8CE] space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#292722]">
            <Truck size={15} className="text-[#6E5B82] shrink-0" aria-hidden="true" />
            {subtotalUsd === 0 ? (
              <span>
                Free worldwide shipping on orders over{" "}
                <strong>{formatUsd(FREE_SHIPPING_THRESHOLD_USD)}</strong>
              </span>
            ) : remainingForFreeShipping > 0 ? (
              <span>
                Add <strong>{formatUsd(remainingForFreeShipping)}</strong> more for{" "}
                <strong>Free Shipping</strong>
              </span>
            ) : (
              <span className="font-semibold text-[#2A6B53]">
                Unlocked: Free Worldwide Shipping!
              </span>
            )}
          </div>
          <div className="h-1.5 w-full bg-[#DED8CE] overflow-hidden">
            <div
              className="h-full bg-[#6E5B82] transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Body */}
        {resolvedRows.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#5C574E]">
              <ShoppingBag size={24} aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="m-0 text-base font-medium text-[#292722]">
                Your bag is empty
              </p>
              <p className="m-0 text-xs text-[#5C574E] max-w-xs">
                Explore BTS lightsticks, GOLDEN hoodies, studio albums, and
                collectibles to start shopping.
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => {
                closeCartDrawer();
                navigate("/shop");
              }}
            >
              <span>Shop Catalogue</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-[#DED8CE] px-5 sm:px-6 list-none m-0">
              {resolvedRows.map(
                ({ item, product, thumbnail, unitPriceUsd, lineTotalUsd }) => (
                  <li key={item.key} className="py-4 flex gap-3.5">
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={closeCartDrawer}
                      className="w-20 aspect-[4/5] bg-[#EFECE6] border border-[#DED8CE] overflow-hidden shrink-0"
                    >
                      <SmartImage
                        src={thumbnail}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={closeCartDrawer}
                            className="text-xs font-medium text-[#292722] hover:text-[#6E5B82] line-clamp-2 leading-snug"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              removeItem(item.key);
                              showToast(`Removed "${product.name}" from bag.`);
                            }}
                            aria-label={`Remove ${product.name}`}
                            className="p-1.5 text-[#5C574E] hover:text-[#B42318] shrink-0 cursor-pointer"
                          >
                            <Trash2 size={14} aria-hidden="true" />
                          </button>
                        </div>

                        {(item.selectedColor || item.selectedSize) && (
                          <p className="m-0 text-[11px] text-[#5C574E] mt-1">
                            {[item.selectedColor, item.selectedSize]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#DED8CE] bg-[#FFFFFF]">
                          <button
                            type="button"
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity for ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] disabled:opacity-35 cursor-pointer"
                          >
                            <Minus size={12} aria-hidden="true" />
                          </button>
                          <span className="min-w-[28px] text-center text-xs font-semibold text-[#292722]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label={`Increase quantity for ${product.name}`}
                            className="w-8 h-8 flex items-center justify-center text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
                          >
                            <Plus size={12} aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-bold text-[#292722] tabular-nums">
                            {formatUsd(lineTotalUsd)}
                          </span>
                          {item.quantity > 1 && (
                            <span className="block text-[10px] text-[#5C574E] tabular-nums">
                              {formatUsd(unitPriceUsd)} each
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                )
              )}
            </ul>

            {/* Footer Actions */}
            <div
              className="p-5 sm:p-6 border-t border-[#DED8CE] bg-[#EFECE6]/55 space-y-4"
              style={{
                paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 0px))",
              }}
            >
              <dl className="m-0 space-y-1.5 text-sm">
                <div className="flex justify-between text-[#5C574E]">
                  <dt>Subtotal</dt>
                  <dd className="m-0 font-medium text-[#292722] tabular-nums">
                    {formatUsd(subtotalUsd)}
                  </dd>
                </div>
                <div className="flex justify-between text-xs text-[#5C574E]">
                  <dt>Shipping</dt>
                  <dd className="m-0 font-medium text-[#292722] tabular-nums">
                    {shippingUsd === 0 ? "Free" : formatUsd(shippingUsd)}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#DED8CE] text-base font-semibold text-[#292722]">
                  <dt>Estimated Total</dt>
                  <dd className="m-0 tabular-nums">
                    {formatUsd(subtotalUsd + shippingUsd)}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 gap-2.5">
                <LinkButton
                  to="/checkout"
                  variant="primary"
                  size="lg"
                  onClick={closeCartDrawer}
                  className="w-full"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </LinkButton>
                <LinkButton
                  to="/cart"
                  variant="ghost"
                  size="sm"
                  onClick={closeCartDrawer}
                  className="w-full"
                >
                  View Full Bag
                </LinkButton>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
