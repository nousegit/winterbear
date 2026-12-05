import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { formatUsd } from "../utils/format";
import { LinkButton } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageMeta } from "../components/common/PageMeta";
import { SmartImage } from "../components/common/SmartImage";

const PAYMENT_LABELS = {
  card: "Credit / Debit Card",
  paypal: "PayPal Express",
  wallet: "Apple Pay / Google Pay",
} as const;

export function OrderConfirmation() {
  const order = useCartStore((state) => state.lastOrder);

  if (!order) {
    return (
      <>
        <PageMeta title="Order Confirmation | WINTERBEAR" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20">
          <EmptyState
            eyebrow="No Active Order"
            title="No recent order found"
            description="Browse the store and place an order to view your confirmation details here."
            action={
              <LinkButton to="/shop" variant="primary">
                Shop Products
              </LinkButton>
            }
          />
        </div>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title={`Order ${order.orderNumber} Confirmed | WINTERBEAR`}
        description="Your Winterbear order confirmation and itemized USD receipt."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-6 sm:space-y-8">
        {/* Confirmation Header */}
        <div className="border border-[#DED8CE] bg-[#FFFFFF] p-6 sm:p-10 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#E8E1EE] text-[#6E5B82] mx-auto">
            <CheckCircle2 size={24} aria-hidden="true" />
          </div>
          <p className="m-0 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6E5B82]">
            ORDER CONFIRMED
          </p>
          <h1 className="m-0 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#292722]">
            Thank you,{" "}
            <em className="font-editorial italic font-medium text-[#6E5B82]">
              {order.customer.fullName}
            </em>
          </h1>
          <p className="m-0 text-sm text-[#5C574E]">
            Order Number:{" "}
            <span className="font-semibold text-[#292722]">
              {order.orderNumber}
            </span>
          </p>
        </div>

        {/* Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          <section
            aria-labelledby="conf-customer-heading"
            className="border border-[#DED8CE] bg-[#FFFFFF] p-5 sm:p-6 space-y-3"
          >
            <h2
              id="conf-customer-heading"
              className="m-0 text-xs font-semibold tracking-[0.16em] uppercase text-[#292722] pb-3 border-b border-[#DED8CE]"
            >
              Shipping Destination
            </h2>
            <dl className="m-0 space-y-2 text-sm">
              <div>
                <dt className="text-xs text-[#5C574E]">Recipient</dt>
                <dd className="m-0 font-medium text-[#292722]">
                  {order.customer.fullName}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C574E]">Contact</dt>
                <dd className="m-0 text-[#292722]">
                  {order.customer.email} · {order.customer.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5C574E]">Address</dt>
                <dd className="m-0 text-[#292722] whitespace-pre-line">
                  {order.customer.address}
                  {"\n"}
                  {order.customer.city}, {order.customer.stateRegion}{" "}
                  {order.customer.postalCode}
                  {"\n"}
                  {order.customer.country}
                </dd>
              </div>
            </dl>
          </section>

          <section
            aria-labelledby="conf-totals-heading"
            className="border border-[#DED8CE] bg-[#FFFFFF] p-5 sm:p-6 space-y-3"
          >
            <h2
              id="conf-totals-heading"
              className="m-0 text-xs font-semibold tracking-[0.16em] uppercase text-[#292722] pb-3 border-b border-[#DED8CE]"
            >
              Payment & Summary
            </h2>
            <dl className="m-0 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#5C574E]">Items</dt>
                <dd className="m-0 font-medium text-[#292722]">
                  {order.totalQuantity}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C574E]">Subtotal</dt>
                <dd className="m-0 font-medium text-[#292722] tabular-nums">
                  {formatUsd(order.subtotalUsd)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C574E]">
                  Shipping (
                  {order.customer.deliveryMethod === "express"
                    ? "DHL / FedEx Express"
                    : "Standard Tracked Air"}
                  )
                </dt>
                <dd className="m-0 font-medium text-[#292722] tabular-nums">
                  {order.shippingUsd === 0 ? "Free" : formatUsd(order.shippingUsd)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C574E]">Payment Method</dt>
                <dd className="m-0 font-medium text-[#6E5B82]">
                  {PAYMENT_LABELS[order.customer.paymentMethod]}
                </dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#DED8CE]">
                <dt className="font-semibold text-[#292722]">Order Total</dt>
                <dd className="m-0 text-base font-bold text-[#292722] tabular-nums">
                  {formatUsd(order.totalUsd)} USD
                </dd>
              </div>
            </dl>
          </section>
        </div>

        {/* Items List */}
        <section
          aria-labelledby="conf-items-heading"
          className="border border-[#DED8CE] bg-[#FFFFFF] p-5 sm:p-6 space-y-4"
        >
          <h2
            id="conf-items-heading"
            className="m-0 text-xs font-semibold tracking-[0.16em] uppercase text-[#292722] pb-3 border-b border-[#DED8CE]"
          >
            Items Ordered ({order.totalQuantity})
          </h2>
          <ul className="divide-y divide-[#DED8CE] list-none p-0 m-0">
            {order.items.map((item, idx) => (
              <li
                key={`${item.productId}-${idx}`}
                className="py-3.5 flex items-center gap-4"
              >
                <div className="w-16 aspect-[4/5] bg-[#EFECE6] border border-[#DED8CE] overflow-hidden shrink-0">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="m-0 text-sm font-medium text-[#292722] truncate">
                    {item.name}
                  </p>
                  <p className="m-0 text-xs text-[#5C574E] mt-0.5">
                    Qty: {item.quantity}
                    {item.selectedColor ? ` · ${item.selectedColor}` : ""}
                    {item.selectedSize ? ` · ${item.selectedSize}` : ""}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-sm font-bold text-[#292722] tabular-nums">
                    {formatUsd(item.unitPriceUsd * item.quantity)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <LinkButton to="/shop" variant="primary" size="lg">
            <span>Continue Shopping</span>
            <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
          <LinkButton to="/" variant="ghost" size="lg">
            Back to Home
          </LinkButton>
        </div>
      </div>
    </>
  );
}
