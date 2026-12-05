export type ProductCategory =
  | "Lightsticks"
  | "Apparel"
  | "Accessories"
  | "Albums & Photocards"
  | "Gifts & Collectibles";

export interface SizeVariant {
  label: string;
  priceUsd?: number;
  compareAtPriceUsd?: number;
  inStock?: boolean;
}

export interface ColorVariant {
  label: string;
  swatchHex: string;
  image: string;
  priceUsd?: number;
}

export interface ProductVariants {
  sizeLabel?: string;
  sizes?: SizeVariant[];
  colorLabel?: string;
  colors?: ColorVariant[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  galleryImages: string[];
  priceUsd: number;
  compareAtPriceUsd?: number;
  variants?: ProductVariants;
  badge?: string;
  featured: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  specs?: ProductSpec[];
  dimensionsNote?: string;
}

export interface CategoryTile {
  slug: ProductCategory;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  toneClass: string;
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export type DeliveryMethod = "standard" | "express";
export type PaymentMethod = "card" | "paypal" | "wallet";

export interface OrderCustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  address: string;
  city: string;
  stateRegion: string;
  postalCode: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
}

export interface OrderItemSnapshot {
  productId: string;
  slug: string;
  name: string;
  image: string;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  unitPriceUsd: number;
}

export interface StoreOrder {
  orderNumber: string;
  placedAtIso: string;
  customer: OrderCustomerDetails;
  items: OrderItemSnapshot[];
  totalQuantity: number;
  subtotalUsd: number;
  shippingUsd: number;
  totalUsd: number;
}
