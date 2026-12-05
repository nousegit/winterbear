import type { Product } from "../types/store";

export const FREE_SHIPPING_THRESHOLD_USD = 50;
export const STANDARD_SHIPPING_USD = 5.99;
export const EXPRESS_SHIPPING_USD = 14.99;

export function assetUrl(path: string): string {
  return encodeURI(path);
}

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatUsd(amount: number): string {
  return usdFormatter.format(amount);
}

export function getVariantPricing(
  product: Product,
  selectedSize?: string,
  selectedColor?: string
): { priceUsd: number; compareAtPriceUsd?: number } {
  const sizeMatch = selectedSize
    ? product.variants?.sizes?.find((s) => s.label === selectedSize)
    : product.variants?.sizes?.[0];
  const colorMatch = selectedColor
    ? product.variants?.colors?.find((c) => c.label === selectedColor)
    : product.variants?.colors?.[0];

  const priceUsd =
    sizeMatch?.priceUsd ?? colorMatch?.priceUsd ?? product.priceUsd;
  const compareAtPriceUsd =
    sizeMatch?.compareAtPriceUsd ?? product.compareAtPriceUsd;

  return { priceUsd, compareAtPriceUsd };
}

export function getDiscountPercent(
  priceUsd: number,
  compareAtPriceUsd?: number
): number | null {
  if (!compareAtPriceUsd || compareAtPriceUsd <= priceUsd) return null;
  return Math.round(((compareAtPriceUsd - priceUsd) / compareAtPriceUsd) * 100);
}

export function getCartItemKey(
  productId: string,
  selectedSize?: string,
  selectedColor?: string
): string {
  return [productId, selectedSize ?? "", selectedColor ?? ""].join("::");
}

export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
