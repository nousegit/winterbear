import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { getProductById } from "../data/products";
import { getTotalCartQuantity, useCartStore } from "../store/cartStore";
import {
  EXPRESS_SHIPPING_USD,
  FREE_SHIPPING_THRESHOLD_USD,
  STANDARD_SHIPPING_USD,
  formatUsd,
  getVariantPricing,
} from "../utils/format";
import { Button, LinkButton } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageMeta } from "../components/common/PageMeta";
import { SmartImage } from "../components/common/SmartImage";
import type {
  DeliveryMethod,
  OrderCustomerDetails,
  OrderItemSnapshot,
  PaymentMethod,
  StoreOrder,
} from "../types/store";

type TextFieldName =
  | "fullName"
  | "email"
  | "phone"
  | "country"
  | "address"
  | "city"
  | "stateRegion"
  | "postalCode";
type FieldErrors = Partial<Record<TextFieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "South Korea",
  "Japan",
  "Singapore",
  "United Arab Emirates",
  "Netherlands",
  "Other",
];

function validateField(name: TextFieldName, value: string): string | undefined {
  const trimmed = value.trim();
  switch (name) {
    case "fullName":
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2)
        return "Full name must be at least 2 characters.";
      return undefined;
    case "email":
      if (!trimmed) return "Please enter an email address.";
      if (!EMAIL_PATTERN.test(trimmed))
        return "Enter a valid email address in the format name@example.com.";
      return undefined;
    case "phone": {
      if (!trimmed) return "Please enter a contact phone number.";
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15)
        return "Enter a valid phone number with 7 to 15 digits.";
      return undefined;
    }
    case "country":
      if (!trimmed) return "Please select your country or region.";
      return undefined;
    case "address":
      if (!trimmed) return "Please enter your street address.";
      if (trimmed.length < 5)
        return "Please enter a complete street or apartment address.";
      return undefined;
    case "city":
      if (!trimmed) return "Please enter your city.";
      return undefined;
    case "stateRegion":
      if (!trimmed) return "Please enter your state or province.";
      return undefined;
    case "postalCode":
      if (!trimmed) return "Please enter a ZIP or postal code.";
      if (trimmed.length < 3 || trimmed.length > 12)
        return "Postal code should be between 3 and 12 characters.";
      return undefined;
    default:
      return undefined;
  }
}

const FIELD_ORDER: TextFieldName[] = [
  "fullName",
  "email",
  "phone",
  "country",
  "address",
  "city",
  "stateRegion",
  "postalCode",
];

const FIELD_ELEMENT_IDS: Record<TextFieldName, string> = {
  fullName: "checkout-name",
  email: "checkout-email",
  phone: "checkout-phone",
  country: "checkout-country",
  address: "checkout-address",
  city: "checkout-city",
  stateRegion: "checkout-state",
  postalCode: "checkout-postal",
};

export function Checkout() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const setLastOrder = useCartStore((state) => state.setLastOrder);

  const [values, setValues] = useState<OrderCustomerDetails>({
    fullName: "",
    email: "",
    phone: "",
    country: "United States",
    address: "",
    city: "",
    stateRegion: "",
    postalCode: "",
    deliveryMethod: "standard",
    paymentMethod: "card",
  });
  const [touched, setTouched] = useState<Partial<Record<TextFieldName, boolean>>>(
    {}
  );
  const [errors, setErrors] = useState<FieldErrors>({});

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
  const subtotalUsd = resolvedRows.reduce((sum, row) => sum + row.lineTotalUsd, 0);
  const standardShippingUsd =
    subtotalUsd >= FREE_SHIPPING_THRESHOLD_USD ? 0 : STANDARD_SHIPPING_USD;
  const shippingUsd =
    values.deliveryMethod === "express"
      ? EXPRESS_SHIPPING_USD
      : standardShippingUsd;
  const totalUsd = subtotalUsd + shippingUsd;

  const handleChange = (name: TextFieldName, nextValue: string) => {
    setValues((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) {
      const nextErr = validateField(name, nextValue);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (name: TextFieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    if (values[name].trim().length > 0) {
      const err = validateField(name, values[name]);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    const nextTouched: Partial<Record<TextFieldName, boolean>> = {};
    let firstInvalidField: TextFieldName | null = null;

    for (const field of FIELD_ORDER) {
      nextTouched[field] = true;
      const err = validateField(field, values[field]);
      if (err) {
        nextErrors[field] = err;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    if (firstInvalidField) {
      document.getElementById(FIELD_ELEMENT_IDS[firstInvalidField])?.focus();
      return;
    }

    const snapshots: OrderItemSnapshot[] = resolvedRows.map(
      ({ item, product, thumbnail, unitPriceUsd }) => ({
        productId: product.id,
        slug: product.slug,
        name: product.name,
        image: thumbnail,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
        unitPriceUsd,
      })
    );

    const order: StoreOrder = {
      orderNumber: `WB-${Math.floor(100000 + Math.random() * 900000)}`,
      placedAtIso: new Date().toISOString(),
      customer: {
        ...values,
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        country: values.country.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        stateRegion: values.stateRegion.trim(),
        postalCode: values.postalCode.trim(),
      },
      items: snapshots,
      totalQuantity,
      subtotalUsd,
      shippingUsd,
      totalUsd,
    };

    setLastOrder(order);
    clearCart();
    navigate("/order-confirmation");
  };

  const renderOrderItemsList = () => (
    <ul className="divide-y divide-[#DED8CE] list-none p-0 m-0 max-h-[320px] overflow-y-auto pr-1">
      {resolvedRows.map(({ item, product, thumbnail, lineTotalUsd }) => (
        <li key={item.key} className="py-3.5 flex gap-3.5">
          <div className="w-16 aspect-[4/5] bg-[#EFECE6] border border-[#DED8CE] overflow-hidden shrink-0">
            <SmartImage
              src={thumbnail}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="m-0 text-xs font-medium text-[#292722] line-clamp-2 leading-snug">
              {product.name}
            </p>
            <p className="m-0 text-[11px] text-[#5C574E] mt-1">
              Qty: {item.quantity}
              {item.selectedColor ? ` · ${item.selectedColor}` : ""}
              {item.selectedSize ? ` · ${item.selectedSize}` : ""}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="block text-xs font-bold text-[#292722] tabular-nums">
              {formatUsd(lineTotalUsd)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <PageMeta
        title="Checkout | WINTERBEAR"
        description="Complete your international shipping and payment details in USD."
      />

      <section className="border-b border-[#DED8CE] bg-[#EFECE6]/50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
          <p className="m-0 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-1">
            GLOBAL EXPRESS CHECKOUT · USD ($)
          </p>
          <h1 className="m-0 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#292722]">
            Checkout
          </h1>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-12">
        {resolvedRows.length === 0 ? (
          <EmptyState
            eyebrow="Bag Empty"
            title="Your bag is empty"
            description="Add items to your shopping bag before proceeding to checkout."
            action={
              <LinkButton to="/shop" variant="primary">
                Browse Store
              </LinkButton>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Mobile Collapsible Order Summary Bar */}
            <details className="lg:hidden border border-[#DED8CE] bg-[#FFFFFF]">
              <summary className="px-4 py-3.5 flex items-center justify-between gap-4 text-sm font-semibold text-[#292722] cursor-pointer list-none">
                <span className="inline-flex items-center gap-2">
                  <span>Order Summary ({totalQuantity})</span>
                  <ChevronDown size={15} aria-hidden="true" />
                </span>
                <span className="font-bold tabular-nums">
                  {formatUsd(totalUsd)}
                </span>
              </summary>
              <div className="px-4 pb-4 border-t border-[#DED8CE]">
                {renderOrderItemsList()}
                <dl className="space-y-2 pt-3 border-t border-[#DED8CE] text-xs m-0">
                  <div className="flex justify-between">
                    <dt className="text-[#5C574E]">Subtotal</dt>
                    <dd className="m-0 font-medium tabular-nums">
                      {formatUsd(subtotalUsd)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#5C574E]">Shipping</dt>
                    <dd className="m-0 font-medium tabular-nums">
                      {shippingUsd === 0 ? "Free" : formatUsd(shippingUsd)}
                    </dd>
                  </div>
                </dl>
              </div>
            </details>

            {/* Checkout Form */}
            <form
              noValidate
              onSubmit={handleSubmit}
              aria-labelledby="checkout-form-heading"
              className="lg:col-span-7 space-y-6"
            >
              {/* Shipping Address Card */}
              <div className="border border-[#DED8CE] bg-[#FFFFFF] p-5 sm:p-8 space-y-5">
                <div className="pb-3.5 border-b border-[#DED8CE]">
                  <h2
                    id="checkout-form-heading"
                    className="m-0 text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#292722]"
                  >
                    1. International Shipping & Contact
                  </h2>
                </div>

                {/* Full Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={values.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    onBlur={() => handleBlur("fullName")}
                    aria-invalid={errors.fullName ? "true" : "false"}
                    aria-describedby={
                      errors.fullName ? "checkout-name-error" : undefined
                    }
                    placeholder="e.g. Hannah Kim"
                    className={`wb-input ${
                      errors.fullName && touched.fullName ? "wb-invalid" : ""
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="checkout-name-error"
                      className="m-0 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                    >
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <span
                      id="checkout-email-hint"
                      className="block text-xs text-[#5C574E]"
                    >
                      Format: name@example.com
                    </span>
                    <input
                      id="checkout-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="next"
                      value={values.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={
                        errors.email
                          ? "checkout-email-hint checkout-email-error"
                          : "checkout-email-hint"
                      }
                      placeholder="you@example.com"
                      className={`wb-input ${
                        errors.email && touched.email ? "wb-invalid" : ""
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="checkout-email-error"
                        className="m-0 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                    >
                      Phone Number <span aria-hidden="true">*</span>
                    </label>
                    <span
                      id="checkout-phone-hint"
                      className="block text-xs text-[#5C574E]"
                    >
                      Include country code for carrier SMS
                    </span>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      enterKeyHint="next"
                      value={values.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      onBlur={() => handleBlur("phone")}
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={
                        errors.phone
                          ? "checkout-phone-hint checkout-phone-error"
                          : "checkout-phone-hint"
                      }
                      placeholder="+1 (555) 234-5678"
                      className={`wb-input ${
                        errors.phone && touched.phone ? "wb-invalid" : ""
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="checkout-phone-error"
                        className="m-0 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Country / Region */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-country"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                  >
                    Country / Region <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="checkout-country"
                    name="country"
                    required
                    autoComplete="country-name"
                    value={values.country}
                    onChange={(e) => handleChange("country", e.target.value)}
                    onBlur={() => handleBlur("country")}
                    aria-invalid={errors.country ? "true" : "false"}
                    className="wb-input cursor-pointer"
                  >
                    {COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Street Address */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-address"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                  >
                    Street Address <span aria-hidden="true">*</span>
                  </label>
                  <span
                    id="checkout-address-hint"
                    className="block text-xs text-[#5C574E]"
                  >
                    Street number, apartment, suite, or unit
                  </span>
                  <textarea
                    id="checkout-address"
                    name="address"
                    rows={3}
                    required
                    autoComplete="street-address"
                    value={values.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    onBlur={() => handleBlur("address")}
                    aria-invalid={errors.address ? "true" : "false"}
                    aria-describedby={
                      errors.address
                        ? "checkout-address-hint checkout-address-error"
                        : "checkout-address-hint"
                    }
                    placeholder="350 Fifth Avenue, Apt 4B"
                    className={`wb-input min-h-[88px] resize-y ${
                      errors.address && touched.address ? "wb-invalid" : ""
                    }`}
                  />
                  {errors.address && (
                    <p
                      id="checkout-address-error"
                      className="m-0 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                    >
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.address}</span>
                    </p>
                  )}
                </div>

                {/* City, State/Province & ZIP */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-city"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                    >
                      City <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-city"
                      name="city"
                      type="text"
                      required
                      autoComplete="address-level2"
                      enterKeyHint="next"
                      value={values.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      onBlur={() => handleBlur("city")}
                      aria-invalid={errors.city ? "true" : "false"}
                      aria-describedby={
                        errors.city ? "checkout-city-error" : undefined
                      }
                      placeholder="e.g. New York"
                      className={`wb-input ${
                        errors.city && touched.city ? "wb-invalid" : ""
                      }`}
                    />
                    {errors.city && (
                      <p
                        id="checkout-city-error"
                        className="m-0 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.city}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-state"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                    >
                      State / Province <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-state"
                      name="stateRegion"
                      type="text"
                      required
                      autoComplete="address-level1"
                      enterKeyHint="next"
                      value={values.stateRegion}
                      onChange={(e) =>
                        handleChange("stateRegion", e.target.value)
                      }
                      onBlur={() => handleBlur("stateRegion")}
                      aria-invalid={errors.stateRegion ? "true" : "false"}
                      aria-describedby={
                        errors.stateRegion ? "checkout-state-error" : undefined
                      }
                      placeholder="e.g. NY"
                      className={`wb-input ${
                        errors.stateRegion && touched.stateRegion
                          ? "wb-invalid"
                          : ""
                      }`}
                    />
                    {errors.stateRegion && (
                      <p
                        id="checkout-state-error"
                        className="m-0 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.stateRegion}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="checkout-postal"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#292722]"
                    >
                      ZIP / Postal Code <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="checkout-postal"
                      name="postalCode"
                      type="text"
                      required
                      autoComplete="postal-code"
                      enterKeyHint="done"
                      value={values.postalCode}
                      onChange={(e) =>
                        handleChange("postalCode", e.target.value)
                      }
                      onBlur={() => handleBlur("postalCode")}
                      aria-invalid={errors.postalCode ? "true" : "false"}
                      aria-describedby={
                        errors.postalCode ? "checkout-postal-error" : undefined
                      }
                      placeholder="e.g. 10118"
                      className={`wb-input ${
                        errors.postalCode && touched.postalCode
                          ? "wb-invalid"
                          : ""
                      }`}
                    />
                    {errors.postalCode && (
                      <p
                        id="checkout-postal-error"
                        className="m-0 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle size={14} aria-hidden="true" />
                        <span>{errors.postalCode}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Delivery Speed */}
              <fieldset className="border border-[#DED8CE] bg-[#FFFFFF] p-5 sm:p-8 space-y-4 m-0">
                <legend className="text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#292722] px-1">
                  2. International Delivery Speed
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    [
                      {
                        id: "standard",
                        title: "Standard Tracked Air",
                        desc: "5–8 business days worldwide",
                        price:
                          standardShippingUsd === 0
                            ? "Free"
                            : formatUsd(standardShippingUsd),
                      },
                      {
                        id: "express",
                        title: "DHL / FedEx Express",
                        desc: "2–4 business days priority",
                        price: formatUsd(EXPRESS_SHIPPING_USD),
                      },
                    ] as const
                  ).map((opt) => {
                    const active = values.deliveryMethod === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                          active
                            ? "border-[#292722] bg-[#E8E1EE]/50"
                            : "border-[#DED8CE] bg-[#F8F7F4] hover:border-[#292722]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value={opt.id}
                          checked={active}
                          onChange={() =>
                            setValues((prev) => ({
                              ...prev,
                              deliveryMethod: opt.id as DeliveryMethod,
                            }))
                          }
                          className="mt-1 cursor-pointer"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#292722]">
                              {opt.title}
                            </span>
                            <span className="text-xs font-bold text-[#292722] tabular-nums">
                              {opt.price}
                            </span>
                          </div>
                          <span className="block text-xs text-[#5C574E] mt-0.5">
                            {opt.desc}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Payment Method */}
              <fieldset className="border border-[#DED8CE] bg-[#FFFFFF] p-5 sm:p-8 space-y-4 m-0">
                <legend className="text-sm sm:text-base font-semibold uppercase tracking-[0.12em] text-[#292722] px-1">
                  3. Payment Option (USD)
                </legend>
                <div className="space-y-2.5">
                  {(
                    [
                      {
                        id: "card",
                        title: "Credit / Debit Card (Visa, Mastercard, Amex)",
                        desc: "Securely processed in USD ($) at order confirmation.",
                      },
                      {
                        id: "paypal",
                        title: "PayPal Express Checkout",
                        desc: "Pay fast using your PayPal balance or linked bank.",
                      },
                      {
                        id: "wallet",
                        title: "Apple Pay / Google Pay",
                        desc: "One-tap encrypted digital wallet payment.",
                      },
                    ] as const
                  ).map((opt) => {
                    const active = values.paymentMethod === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                          active
                            ? "border-[#292722] bg-[#E8E1EE]/50"
                            : "border-[#DED8CE] bg-[#F8F7F4] hover:border-[#292722]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={opt.id}
                          checked={active}
                          onChange={() =>
                            setValues((prev) => ({
                              ...prev,
                              paymentMethod: opt.id as PaymentMethod,
                            }))
                          }
                          className="mt-1 cursor-pointer"
                        />
                        <div>
                          <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#292722]">
                            {opt.title}
                          </span>
                          <span className="block text-xs text-[#5C574E] mt-0.5">
                            {opt.desc}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#5C574E] hover:text-[#292722]"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Return to Bag</span>
                </Link>

                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  <Lock size={15} aria-hidden="true" />
                  <span>Place Order · {formatUsd(totalUsd)}</span>
                </Button>
              </div>
            </form>

            {/* Desktop Order Summary Sidebar */}
            <aside
              aria-label="Order summary"
              className="hidden lg:block lg:col-span-5 border border-[#DED8CE] bg-[#FFFFFF] p-7 space-y-5 sticky top-24"
            >
              <div className="flex items-center justify-between pb-3.5 border-b border-[#DED8CE]">
                <h2 className="m-0 text-sm font-semibold tracking-[0.16em] uppercase text-[#292722]">
                  Order Summary
                </h2>
                <span className="text-xs text-[#5C574E]">
                  {totalQuantity} {totalQuantity === 1 ? "Item" : "Items"}
                </span>
              </div>

              {renderOrderItemsList()}

              <dl className="space-y-2.5 pt-4 border-t border-[#DED8CE] text-sm m-0">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C574E]">Subtotal</dt>
                  <dd className="m-0 font-medium text-[#292722] tabular-nums">
                    {formatUsd(subtotalUsd)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#5C574E]">
                    Shipping (
                    {values.deliveryMethod === "express" ? "Express" : "Standard"}
                    )
                  </dt>
                  <dd className="m-0 font-medium text-[#292722] tabular-nums">
                    {shippingUsd === 0 ? "Free" : formatUsd(shippingUsd)}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#DED8CE] flex items-baseline justify-between gap-4">
                  <dt className="text-base font-semibold text-[#292722]">Total</dt>
                  <dd className="m-0 text-xl font-bold text-[#292722] tabular-nums">
                    {formatUsd(totalUsd)} USD
                  </dd>
                </div>
              </dl>

              <div className="flex items-center gap-2 text-xs text-[#5C574E] pt-1">
                <ShieldCheck
                  size={15}
                  className="text-[#6E5B82] shrink-0"
                  aria-hidden="true"
                />
                <span>Tracked worldwide shipping · 14-day size exchanges</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}
