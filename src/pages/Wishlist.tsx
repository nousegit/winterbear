import { Link } from "react-router-dom";
import { ArrowRight, Eye, ShoppingBag, Trash2 } from "lucide-react";
import { getProductById } from "../data/products";
import { useCartStore } from "../store/cartStore";
import { useUiStore } from "../store/uiStore";
import { useWishlistStore } from "../store/wishlistStore";
import { formatUsd, getVariantPricing } from "../utils/format";
import { Button, LinkButton } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageMeta } from "../components/common/PageMeta";
import { SmartImage } from "../components/common/SmartImage";
import type { Product } from "../types/store";

export function Wishlist() {
  const wishlistIds = useWishlistStore((state) => state.productIds);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUiStore((state) => state.showToast);
  const openQuickView = useUiStore((state) => state.openQuickView);

  const savedProducts = wishlistIds
    .map((id) => getProductById(id))
    .filter((item): item is Product => Boolean(item));

  const handleAddToCart = (product: Product) => {
    addItem(product, { quantity: 1 });
    showToast(`Added "${product.name}" to your shopping bag.`);
  };

  const handleAddAllToBag = () => {
    savedProducts.forEach((product) => addItem(product, { quantity: 1 }));
    showToast(
      `Added ${savedProducts.length} saved ${
        savedProducts.length === 1 ? "item" : "items"
      } to your shopping bag.`
    );
  };

  return (
    <>
      <PageMeta
        title="Saved Wishlist | WINTERBEAR"
        description="Your saved Winterbear merchandise wishlist items."
      />

      <section className="border-b border-[#DED8CE] bg-[#EFECE6]/50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="m-0 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-1.5">
              SAVED ITEMS ({savedProducts.length})
            </p>
            <h1 className="m-0 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#292722]">
              Your{" "}
              <em className="font-editorial italic font-medium text-[#6E5B82]">
                wishlist
              </em>
            </h1>
          </div>

          {savedProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" size="sm" onClick={handleAddAllToBag}>
                <ShoppingBag size={14} aria-hidden="true" />
                <span>Add All to Bag</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  clearWishlist();
                  showToast("Cleared all saved items from your wishlist.");
                }}
              >
                Clear Wishlist
              </Button>
            </div>
          )}
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-8 sm:py-14">
        {savedProducts.length === 0 ? (
          <EmptyState
            eyebrow="Empty Wishlist"
            title="No saved items yet"
            description="Tap the heart icon on any hoodie, lightstick, album, or accessory to save it for later."
            action={
              <LinkButton to="/shop" variant="primary">
                <span>Browse Products</span>
                <ArrowRight size={15} aria-hidden="true" />
              </LinkButton>
            }
          />
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {savedProducts.map((product) => {
              const { priceUsd, compareAtPriceUsd } = getVariantPricing(product);
              return (
                <article
                  key={product.id}
                  className="border border-[#DED8CE] bg-[#FFFFFF] flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/product/${product.slug}`}
                      className="block aspect-[4/5] bg-[#EFECE6] overflow-hidden border-b border-[#DED8CE]"
                    >
                      <SmartImage
                        src={product.mainImage}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                      />
                    </Link>
                    <div className="p-3 sm:p-4 space-y-1.5">
                      <p className="m-0 text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase text-[#6E5B82]">
                        {product.category}
                      </p>
                      <h2 className="m-0 text-xs sm:text-sm font-medium text-[#292722] leading-snug line-clamp-2">
                        <Link
                          to={`/product/${product.slug}`}
                          className="hover:text-[#6E5B82]"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <div className="flex items-baseline gap-2 pt-0.5">
                        <span className="text-sm sm:text-base font-bold text-[#292722] tabular-nums">
                          {formatUsd(priceUsd)}
                        </span>
                        {compareAtPriceUsd && compareAtPriceUsd > priceUsd && (
                          <span className="text-[11px] line-through text-[#7B746B] tabular-nums">
                            {formatUsd(compareAtPriceUsd)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-3 sm:px-4 pb-3 sm:pb-4 pt-1 flex items-center gap-1.5 sm:gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="flex-1 !px-2 sm:!px-4"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag size={13} aria-hidden="true" />
                      <span>Add</span>
                    </Button>
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      aria-label={`Select options for ${product.name}`}
                      title="Select size & color"
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center border border-[#DED8CE] text-[#292722] hover:border-[#292722] transition-colors cursor-pointer"
                    >
                      <Eye size={14} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        removeFromWishlist(product.id);
                        showToast(
                          `Removed "${product.name}" from your wishlist.`
                        );
                      }}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center border border-[#DED8CE] text-[#5C574E] hover:text-[#B42318] hover:border-[#B42318] transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
