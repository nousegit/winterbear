import { Link } from "react-router-dom";
import { ACTIVE_CATEGORIES } from "../../data/products";
import { SITE_CONFIG } from "../../data/siteConfig";
import { assetUrl } from "../../utils/format";

export function Footer() {
  return (
    <footer className="bg-[#292722] text-[#F8F7F4] pt-12 sm:pt-14 pb-8 px-4 sm:px-6 lg:px-12 border-t border-[#3D3A33]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-10 border-b border-[#3E3B34]">
          {/* Brand */}
          <div className="space-y-3.5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="inline-flex items-center justify-center bg-[#F8F7F4] px-2 py-1 rounded-sm">
                <img
                  src={assetUrl(SITE_CONFIG.logoPath)}
                  alt="Winterbear"
                  width={160}
                  height={100}
                  loading="lazy"
                  className="h-8 w-auto object-contain"
                />
              </span>
              <span className="flex flex-col">
                <span className="text-lg font-bold tracking-[0.18em]">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="text-[9px] tracking-[0.22em] text-[#C8C2B8]">
                  {SITE_CONFIG.brandTagline}
                </span>
              </span>
            </Link>
            <p className="text-sm text-[#D6D0C6] leading-relaxed max-w-xs m-0">
              {SITE_CONFIG.editorialSubtitle}
            </p>
          </div>

          {/* Categories */}
          <nav aria-label="Shop categories">
            <h2 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E8E1EE] mb-3.5">
              Shop Categories
            </h2>
            <ul className="space-y-2 list-none p-0 m-0 text-sm text-[#D6D0C6]">
              {ACTIVE_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category)}`}
                    className="inline-block py-0.5 hover:text-[#F8F7F4] transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Store Links */}
          <nav aria-label="Store links">
            <h2 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E8E1EE] mb-3.5">
              Store & Account
            </h2>
            <ul className="space-y-2 list-none p-0 m-0 text-sm text-[#D6D0C6]">
              <li>
                <Link
                  to="/shop"
                  className="inline-block py-0.5 hover:text-[#F8F7F4] transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?featured=true"
                  className="inline-block py-0.5 hover:text-[#F8F7F4] transition-colors"
                >
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="inline-block py-0.5 hover:text-[#F8F7F4] transition-colors"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="inline-block py-0.5 hover:text-[#F8F7F4] transition-colors"
                >
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link
                  to="/checkout"
                  className="inline-block py-0.5 hover:text-[#F8F7F4] transition-colors"
                >
                  Checkout
                </Link>
              </li>
            </ul>
          </nav>

          {/* Customer Support & Worldwide Shipping */}
          <div className="space-y-2.5">
            <h2 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E8E1EE] mb-3.5">
              Global Shipping & Support
            </h2>
            <p className="m-0 text-sm text-[#F8F7F4] font-medium">
              {SITE_CONFIG.footer.supportEmail}
            </p>
            <p className="m-0 text-xs text-[#C8C2B8]">
              {SITE_CONFIG.footer.supportHours}
            </p>
            <p className="m-0 pt-1 text-xs text-[#D6D0C6] leading-relaxed">
              {SITE_CONFIG.footer.shippingNote}
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] tracking-[0.1em] uppercase text-[#C8C2B8]">
          <span>{SITE_CONFIG.footer.copyright}</span>
          <span>USD ($) · VISA · MASTERCARD · PAYPAL · WORLDWIDE SHIPPING</span>
        </div>
      </div>
    </footer>
  );
}
