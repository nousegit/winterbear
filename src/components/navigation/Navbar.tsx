import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { ACTIVE_CATEGORIES } from "../../data/products";
import { SITE_CONFIG } from "../../data/siteConfig";
import { getTotalCartQuantity, useCartStore } from "../../store/cartStore";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";
import { assetUrl } from "../../utils/format";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const cartItems = useCartStore((state) => state.items);
  const wishlistIds = useWishlistStore((state) => state.productIds);
  const openCartDrawer = useUiStore((state) => state.openCartDrawer);
  const cartCount = getTotalCartQuantity(cartItems);
  const wishlistCount = wishlistIds.length;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const drawerRef = useRef<HTMLDialogElement>(null);
  const drawerSheetRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (mobileMenuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileMenuOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!categoriesOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(event.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCategoriesOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [categoriesOpen]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors py-1 border-b whitespace-nowrap ${
      isActive
        ? "text-[#292722] border-[#292722]"
        : "text-[#5C574E] border-transparent hover:text-[#292722]"
    }`;

  return (
    <header className="sticky top-0 z-30 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-[#DED8CE]">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-[64px] sm:h-[76px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mobile Trigger + Logo + Desktop Nav */}
        <div className="flex items-center gap-2.5 sm:gap-5 lg:gap-8 min-w-0">
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 -ml-1.5 text-[#292722] hover:bg-[#EFECE6] transition-colors shrink-0 cursor-pointer"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={21} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <Link
            to="/"
            aria-label="Winterbear Home"
            className="flex items-center gap-2 shrink-0"
          >
            <img
              src={assetUrl(SITE_CONFIG.logoPath)}
              alt=""
              width={160}
              height={100}
              className="h-7 sm:h-9 w-auto object-contain mix-blend-multiply shrink-0"
            />
            <span className="flex flex-col items-start leading-none">
              <span className="text-sm sm:text-lg font-bold tracking-[0.16em] sm:tracking-[0.18em] text-[#292722]">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden sm:block text-[8px] tracking-[0.2em] text-[#5C574E] mt-1">
                {SITE_CONFIG.brandTagline}
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 pl-4 border-l border-[#DED8CE]"
          >
            <NavLink to="/shop" end className={navLinkClass}>
              Shop All
            </NavLink>

            <div className="relative" ref={categoriesRef}>
              <button
                type="button"
                className={`inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors py-1 border-b cursor-pointer ${
                  categoriesOpen
                    ? "text-[#292722] border-[#292722]"
                    : "text-[#5C574E] border-transparent hover:text-[#292722]"
                }`}
                aria-expanded={categoriesOpen}
                aria-controls="desktop-categories-menu"
                onClick={() => setCategoriesOpen((prev) => !prev)}
              >
                <span>Categories</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {categoriesOpen && (
                <div
                  id="desktop-categories-menu"
                  className="absolute left-0 top-full mt-4 w-64 bg-[#F8F7F4] border border-[#DED8CE] shadow-lg p-3 z-40"
                >
                  <p className="px-3 pt-1 pb-2 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5C574E] border-b border-[#DED8CE]">
                    Shop by Category
                  </p>
                  <ul className="mt-1.5 space-y-0.5 list-none p-0 m-0">
                    {ACTIVE_CATEGORIES.map((category) => (
                      <li key={category}>
                        <Link
                          to={`/shop?category=${encodeURIComponent(category)}`}
                          className="block px-3 py-2.5 text-xs font-medium text-[#292722] hover:bg-[#E8E1EE]/70 transition-colors"
                          onClick={() => setCategoriesOpen(false)}
                        >
                          {category}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <Link
              to="/shop?category=Lightsticks"
              className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C574E] hover:text-[#292722] transition-colors py-1 whitespace-nowrap"
            >
              Lightsticks
            </Link>
            <Link
              to="/shop?category=Apparel"
              className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C574E] hover:text-[#292722] transition-colors py-1 whitespace-nowrap"
            >
              Apparel
            </Link>
            <Link
              to="/shop?category=Albums+%26+Photocards"
              className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C574E] hover:text-[#292722] transition-colors py-1 whitespace-nowrap"
            >
              Albums
            </Link>
            <Link
              to="/shop?category=Gifts+%26+Collectibles"
              className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C574E] hover:text-[#292722] transition-colors py-1 whitespace-nowrap"
            >
              Gift Sets
            </Link>
          </nav>
        </div>

        {/* Right: Search, Wishlist, Bag */}
        <div className="flex items-center justify-end gap-1 sm:gap-2.5 shrink-0">
          <search className="hidden xl:block">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center border border-[#DED8CE] bg-[#FFFFFF] px-3 h-10 w-64 focus-within:border-[#292722] transition-colors"
            >
              <label htmlFor="desktop-inline-search" className="visually-hidden">
                Search products
              </label>
              <Search
                size={15}
                className="text-[#5C574E] shrink-0 mr-2"
                aria-hidden="true"
              />
              <input
                id="desktop-inline-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hoodies, albums, lightsticks..."
                className="flex-1 bg-transparent border-0 outline-none text-xs text-[#292722] placeholder:text-[#7B746B]"
                autoComplete="off"
              />
            </form>
          </search>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? "Close search bar" : "Search products"}
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 text-[#292722] hover:bg-[#EFECE6] transition-colors cursor-pointer"
          >
            {searchOpen ? (
              <X size={19} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Search size={19} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} ${
              wishlistCount === 1 ? "item" : "items"
            }`}
            className="relative inline-flex items-center justify-center gap-1.5 min-w-[44px] h-11 px-1.5 sm:px-2 text-[#292722] hover:bg-[#EFECE6] transition-colors"
          >
            <Heart size={19} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden md:inline text-[11px] font-semibold tracking-[0.12em] uppercase">
              Wishlist
            </span>
            <span
              className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full ${
                wishlistCount > 0
                  ? "bg-[#9380A7] text-[#F8F7F4]"
                  : "bg-[#EFECE6] text-[#5C574E]"
              }`}
            >
              {wishlistCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Open shopping bag, ${cartCount} ${
              cartCount === 1 ? "item" : "items"
            }`}
            className="inline-flex items-center justify-center gap-1.5 min-w-[44px] h-11 px-2.5 bg-[#292722] text-[#F8F7F4] hover:bg-[#3A3730] transition-colors cursor-pointer"
          >
            <ShoppingBag size={17} strokeWidth={1.8} aria-hidden="true" />
            <span className="hidden sm:inline text-[11px] font-semibold tracking-[0.12em] uppercase">
              Bag
            </span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full bg-[#F8F7F4] text-[#292722]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Panel (mobile & tablet) */}
      {searchOpen && (
        <div
          id="header-search-panel"
          className="xl:hidden border-t border-[#DED8CE] bg-[#F8F7F4] px-3 sm:px-6 lg:px-10 py-3"
        >
          <search className="max-w-[1440px] mx-auto">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 border-b border-[#292722] pb-2"
            >
              <label htmlFor="header-search-input" className="visually-hidden">
                Search Winterbear products
              </label>
              <Search
                size={17}
                className="text-[#5C574E] shrink-0"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="header-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hoodies, lightsticks, albums..."
                className="flex-1 min-w-0 bg-transparent border-0 outline-none text-base text-[#292722] placeholder:text-[#7B746B]"
                autoComplete="off"
              />
              <button
                type="submit"
                className="min-h-[40px] px-4 bg-[#292722] text-[#F8F7F4] text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-[#3A3730] transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>
            </form>
          </search>
        </div>
      )}

      {/* Accessible Mobile Navigation Drawer (<dialog>) */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Mobile menu"
        className="wb-drawer"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setMobileMenuOpen(false)}
        onClick={(event) => {
          if (
            drawerSheetRef.current &&
            !drawerSheetRef.current.contains(event.target as Node)
          ) {
            setMobileMenuOpen(false);
          }
        }}
      >
        <div
          ref={drawerSheetRef}
          className="flex flex-col h-full p-5 sm:p-6"
          style={{
            paddingBottom: "max(1.25rem, env(safe-area-inset-bottom, 0px))",
          }}
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#DED8CE]">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2"
            >
              <img
                src={assetUrl(SITE_CONFIG.logoPath)}
                alt=""
                width={160}
                height={100}
                className="h-7 w-auto object-contain mix-blend-multiply"
              />
              <span className="text-base font-bold tracking-[0.18em]">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <button
              type="button"
              autoFocus
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          {/* Search inside mobile drawer */}
          <search className="pt-4">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <label htmlFor="drawer-search-input" className="visually-hidden">
                Search store
              </label>
              <input
                id="drawer-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search merch, albums..."
                className="wb-input !min-h-[44px] !py-2 !text-sm flex-1 min-w-0"
              />
              <button
                type="submit"
                aria-label="Search"
                className="w-11 h-11 bg-[#292722] text-[#F8F7F4] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Search size={17} aria-hidden="true" />
              </button>
            </form>
          </search>

          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 list-none p-0 m-0">
              <li>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-[44px] py-2 text-base font-medium text-[#292722] border-b border-[#EFECE6]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/shop"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-h-[44px] py-2 text-base font-medium text-[#292722] border-b border-[#EFECE6]"
                >
                  Shop All Products
                </Link>
              </li>
              <li className="py-3 border-b border-[#EFECE6]">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C574E] mb-1.5">
                  Departments
                </p>
                <ul className="space-y-0.5 pl-2 list-none m-0">
                  {ACTIVE_CATEGORIES.map((category) => (
                    <li key={category}>
                      <Link
                        to={`/shop?category=${encodeURIComponent(category)}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center min-h-[40px] py-1.5 text-sm text-[#292722] hover:text-[#6E5B82]"
                      >
                        {category}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between min-h-[44px] py-2 text-base font-medium text-[#292722] border-b border-[#EFECE6]"
                >
                  <span>Wishlist</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E8E1EE] text-[#292722]">
                    {wishlistCount}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between min-h-[44px] py-2 text-base font-medium text-[#292722]"
                >
                  <span>Shopping Bag</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#292722] text-[#F8F7F4]">
                    {cartCount}
                  </span>
                </Link>
              </li>
            </ul>
          </nav>

          <div className="pt-4 border-t border-[#DED8CE] text-xs text-[#5C574E]">
            Free worldwide shipping over $50 · Prices in USD
          </div>
        </div>
      </dialog>
    </header>
  );
}
