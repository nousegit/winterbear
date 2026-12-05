import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Grid2x2,
  Grid3x3,
  LayoutList,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ACTIVE_CATEGORIES, PRODUCTS } from "../data/products";
import type { ProductCategory } from "../types/store";
import { formatUsd } from "../utils/format";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { PageMeta } from "../components/common/PageMeta";
import { ProductCard } from "../components/product/ProductCard";

type SortOption =
  | "curated"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "name-asc";

type GridViewMode = "grid-3" | "grid-4" | "list";

const MAX_PRICE_USD = Math.ceil(
  Math.max(...PRODUCTS.map((p) => p.priceUsd)) / 5
) * 5;

const SIZE_FILTER_OPTIONS = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "XXXL",
  "Small",
  "Big",
  "Medium",
  "Large",
] as const;

const COLOR_FILTER_OPTIONS = [
  { label: "Black", hex: "#242423", match: ["black", "matte black", "jet black"] },
  { label: "White", hex: "#F5F4F0", match: ["white", "shine", "crisp white"] },
  { label: "Blue", hex: "#23408E", match: ["blue", "navy", "substance"] },
  { label: "Pink", hex: "#F3B6C8", match: ["pink", "baby pink"] },
  { label: "Purple", hex: "#7A5FA0", match: ["purple", "pastel plush"] },
  { label: "Gray", hex: "#9CA3AF", match: ["gray", "charcoal", "compact sleeve"] },
  { label: "Green", hex: "#2A6B53", match: ["green", "solid"] },
  { label: "Red", hex: "#D12C26", match: ["red"] },
  { label: "Beige / Gold", hex: "#DDD5C7", match: ["beige", "yellow", "butter"] },
] as const;

export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get("category") ?? "All";
  const initialQuery = searchParams.get("q") ?? "";
  const initialFeatured = searchParams.get("featured") === "true";
  const initialSort = (searchParams.get("sort") as SortOption) || "curated";

  const [selectedCategory, setSelectedCategory] = useState<string>(
    ACTIVE_CATEGORIES.includes(initialCategory as ProductCategory)
      ? initialCategory
      : "All"
  );
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [featuredOnly, setFeaturedOnly] = useState<boolean>(initialFeatured);
  const [onSaleOnly, setOnSaleOnly] = useState<boolean>(false);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [viewMode, setViewMode] = useState<GridViewMode>("grid-3");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const drawerSheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paramCat = searchParams.get("category") ?? "All";
    setSelectedCategory(
      ACTIVE_CATEGORIES.includes(paramCat as ProductCategory) ? paramCat : "All"
    );
    setSearchQuery(searchParams.get("q") ?? "");
    setFeaturedOnly(searchParams.get("featured") === "true");
    const paramSort = searchParams.get("sort") as SortOption | null;
    if (
      paramSort &&
      ["curated", "price-asc", "price-desc", "rating-desc", "name-asc"].includes(
        paramSort
      )
    ) {
      setSortBy(paramSort);
    } else {
      setSortBy("curated");
    }
  }, [searchParams]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (mobileFiltersOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileFiltersOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileFiltersOpen]);

  const updateUrlParams = (updates: {
    category?: string;
    q?: string;
    featured?: boolean;
    sort?: SortOption;
  }) => {
    const next = new URLSearchParams(searchParams);
    if (updates.category !== undefined) {
      if (updates.category === "All") next.delete("category");
      else next.set("category", updates.category);
    }
    if (updates.q !== undefined) {
      if (!updates.q.trim()) next.delete("q");
      else next.set("q", updates.q.trim());
    }
    if (updates.featured !== undefined) {
      if (!updates.featured) next.delete("featured");
      else next.set("featured", "true");
    }
    if (updates.sort !== undefined) {
      if (updates.sort === "curated") next.delete("sort");
      else next.set("sort", updates.sort);
    }
    setSearchParams(next, { replace: true });
  };

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setFeaturedOnly(false);
    setOnSaleOnly(false);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSortBy("curated");
    setMinPrice("");
    setMaxPrice("");
    setSearchParams({}, { replace: true });
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (colorLabel: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorLabel)
        ? prev.filter((c) => c !== colorLabel)
        : [...prev, colorLabel]
    );
  };

  const minVal = minPrice.trim() === "" ? 0 : Number(minPrice);
  const maxVal = maxPrice.trim() === "" ? Infinity : Number(maxPrice);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = PRODUCTS.filter((product) => {
      if (
        selectedCategory !== "All" &&
        product.category !== selectedCategory
      ) {
        return false;
      }
      if (featuredOnly && !product.featured) {
        return false;
      }
      if (
        onSaleOnly &&
        (!product.compareAtPriceUsd ||
          product.compareAtPriceUsd <= product.priceUsd)
      ) {
        return false;
      }
      if (!Number.isNaN(minVal) && product.priceUsd < minVal) {
        return false;
      }
      if (!Number.isNaN(maxVal) && product.priceUsd > maxVal) {
        return false;
      }
      if (selectedSizes.length > 0) {
        const productSizes = (product.variants?.sizes ?? []).map((s) =>
          s.label.toLowerCase()
        );
        const hasMatch = selectedSizes.some((sel) => {
          const target = sel.toLowerCase();
          return productSizes.some(
            (ps) => ps === target || ps.startsWith(`${target} `)
          );
        });
        if (!hasMatch) return false;
      }
      if (selectedColors.length > 0) {
        const productColors = (product.variants?.colors ?? []).map((c) =>
          c.label.toLowerCase()
        );
        const hasMatch = selectedColors.some((sel) => {
          const bucket = COLOR_FILTER_OPTIONS.find((c) => c.label === sel);
          if (!bucket) return false;
          return productColors.some((pc) =>
            bucket.match.some((kw) => pc.includes(kw))
          );
        });
        if (!hasMatch) return false;
      }
      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.shortDescription,
          product.fullDescription,
          product.sku,
          ...product.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...matched];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.priceUsd - b.priceUsd);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.priceUsd - a.priceUsd);
        break;
      case "rating-desc":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return sorted;
  }, [
    selectedCategory,
    featuredOnly,
    onSaleOnly,
    minVal,
    maxVal,
    selectedSizes,
    selectedColors,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    searchQuery.trim() !== "" ||
    featuredOnly ||
    onSaleOnly ||
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    minPrice.trim() !== "" ||
    maxPrice.trim() !== "" ||
    sortBy !== "curated";

  const applyPricePreset = (min: string, max: string) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  const renderFilterControls = (idPrefix: string) => (
    <div className="space-y-6">
      {/* Search */}
      <div className="space-y-2">
        <label
          htmlFor={`${idPrefix}-search`}
          className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#292722]"
        >
          Search Products
        </label>
        <div className="relative">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5C574E] pointer-events-none"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-search`}
            type="search"
            value={searchQuery}
            onChange={(e) => {
              const val = e.target.value;
              setSearchQuery(val);
              updateUrlParams({ q: val });
            }}
            placeholder="Hoodie, ARMY bomb, album..."
            className="wb-input !pl-9 !pr-8 !min-h-[42px] !text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                updateUrlParams({ q: "" });
              }}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#5C574E] hover:text-[#292722] cursor-pointer"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <fieldset className="space-y-2 border-0 p-0 m-0">
        <legend className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#292722] mb-2">
          Category
        </legend>
        <div className="space-y-1">
          {(["All", ...ACTIVE_CATEGORIES] as const).map((category) => {
            const count =
              category === "All"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(category);
                  updateUrlParams({ category });
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#292722] text-[#F8F7F4] border-[#292722] font-semibold"
                    : "bg-[#FFFFFF] text-[#292722] border-[#DED8CE] hover:border-[#292722]"
                }`}
              >
                <span>{category === "All" ? "All Categories" : category}</span>
                <span className={active ? "text-[#E8E1EE]" : "text-[#5C574E]"}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Size */}
      <fieldset className="space-y-2.5 pt-3 border-t border-[#DED8CE] border-x-0 border-b-0 p-0 m-0">
        <legend className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#292722] pt-2">
          Size / Edition
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {SIZE_FILTER_OPTIONS.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSize(size)}
                className={`min-h-[32px] px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#292722] text-[#F8F7F4] border-[#292722]"
                    : "bg-[#FFFFFF] text-[#292722] border-[#DED8CE] hover:border-[#292722]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Color */}
      <fieldset className="space-y-2.5 pt-3 border-t border-[#DED8CE] border-x-0 border-b-0 p-0 m-0">
        <legend className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#292722] pt-2">
          Color
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {COLOR_FILTER_OPTIONS.map((color) => {
            const active = selectedColors.includes(color.label);
            return (
              <button
                key={color.label}
                type="button"
                aria-pressed={active}
                onClick={() => toggleColor(color.label)}
                className={`inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#E8E1EE] border-[#292722] font-semibold text-[#292722]"
                    : "bg-[#FFFFFF] border-[#DED8CE] text-[#292722] hover:border-[#292722]"
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-[#292722]/25 shrink-0"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
                <span>{color.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Price Range (USD) */}
      <fieldset className="space-y-2.5 pt-3 border-t border-[#DED8CE] border-x-0 border-b-0 p-0 m-0">
        <legend className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#292722] pt-2">
          Price Range (USD)
        </legend>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor={`${idPrefix}-min-price`}
              className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C574E] mb-1"
            >
              Min ($)
            </label>
            <input
              id={`${idPrefix}-min-price`}
              type="number"
              min={0}
              max={MAX_PRICE_USD}
              step="1"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="wb-input !min-h-[38px] !py-1 !text-sm"
            />
          </div>
          <div>
            <label
              htmlFor={`${idPrefix}-max-price`}
              className="block text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5C574E] mb-1"
            >
              Max ($)
            </label>
            <input
              id={`${idPrefix}-max-price`}
              type="number"
              min={0}
              max={MAX_PRICE_USD}
              step="1"
              placeholder={String(MAX_PRICE_USD)}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="wb-input !min-h-[38px] !py-1 !text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {[
            { label: "Any", min: "", max: "" },
            { label: "Under $20", min: "", max: "20" },
            { label: "$20 – $40", min: "20", max: "40" },
            { label: "$40+", min: "40", max: "" },
          ].map((preset) => {
            const active = minPrice === preset.min && maxPrice === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPricePreset(preset.min, preset.max)}
                className={`min-h-[32px] px-2.5 py-1 text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#E8E1EE] border-[#9380A7] font-semibold text-[#292722]"
                    : "bg-[#FFFFFF] border-[#DED8CE] text-[#5C574E] hover:border-[#292722]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Toggles */}
      <div className="pt-3 border-t border-[#DED8CE] space-y-2">
        <label
          htmlFor={`${idPrefix}-featured`}
          className="flex items-center justify-between gap-3 py-1 cursor-pointer min-h-[36px]"
        >
          <span className="text-xs font-medium text-[#292722]">
            Bestsellers Only
          </span>
          <input
            id={`${idPrefix}-featured`}
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => {
              const checked = e.target.checked;
              setFeaturedOnly(checked);
              updateUrlParams({ featured: checked });
            }}
            className="w-4 h-4 cursor-pointer"
          />
        </label>

        <label
          htmlFor={`${idPrefix}-sale`}
          className="flex items-center justify-between gap-3 py-1 cursor-pointer min-h-[36px]"
        >
          <span className="text-xs font-medium text-[#292722]">
            On Sale / Special Price
          </span>
          <input
            id={`${idPrefix}-sale`}
            type="checkbox"
            checked={onSaleOnly}
            onChange={(e) => setOnSaleOnly(e.target.checked)}
            className="w-4 h-4 cursor-pointer"
          />
        </label>
      </div>

      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={handleClearFilters}
        >
          Reset All Filters
        </Button>
      )}
    </div>
  );

  const gridClass =
    viewMode === "grid-4"
      ? "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5"
      : viewMode === "grid-3"
        ? "grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6"
        : "flex flex-col gap-3 sm:gap-4";

  return (
    <>
      <PageMeta
        title="Shop All Merchandise | WINTERBEAR"
        description="Filter Winterbear K-pop merchandise by category, size, color, and USD price."
      />

      {/* Page Header */}
      <section className="border-b border-[#DED8CE] bg-[#EFECE6]/50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <p className="m-0 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6E5B82] mb-1">
                WINTERBEAR GLOBAL STORE · USD ($)
              </p>
              <h1 className="m-0 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#292722]">
                {selectedCategory === "All" ? (
                  <>
                    Shop all{" "}
                    <em className="font-editorial italic font-medium text-[#6E5B82]">
                      merchandise
                    </em>
                  </>
                ) : (
                  selectedCategory
                )}
              </h1>
            </div>
            <p className="m-0 text-xs font-semibold tracking-[0.12em] uppercase text-[#5C574E]">
              {filteredProducts.length} of {PRODUCTS.length} Products
            </p>
          </div>

          {/* Mobile Quick Category Strip */}
          <div className="lg:hidden mt-4 flex overflow-x-auto pb-1 -mx-4 px-4 gap-2 no-scrollbar">
            {(["All", ...ACTIVE_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    updateUrlParams({ category: cat });
                  }}
                  className={`shrink-0 min-h-[38px] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] border cursor-pointer ${
                    active
                      ? "bg-[#292722] text-[#F8F7F4] border-[#292722]"
                      : "bg-[#FFFFFF] text-[#292722] border-[#DED8CE]"
                  }`}
                >
                  {cat === "All" ? "All" : cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 py-6 sm:py-10">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 pb-4 mb-6 border-b border-[#DED8CE]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="shop-filter-drawer"
              className="lg:hidden inline-flex items-center gap-2 min-h-[40px] px-3.5 border border-[#292722] bg-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>Filters</span>
            </button>

            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  updateUrlParams({ category: "All" });
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#E8E1EE] border border-[#9380A7]/40 text-[11px] font-semibold text-[#292722] cursor-pointer"
              >
                <span>{selectedCategory}</span>
                <X size={12} aria-hidden="true" />
              </button>
            )}

            {selectedSizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#E8E1EE] border border-[#9380A7]/40 text-[11px] font-semibold text-[#292722] cursor-pointer"
              >
                <span>Size: {sz}</span>
                <X size={12} aria-hidden="true" />
              </button>
            ))}

            {selectedColors.map((cl) => (
              <button
                key={cl}
                type="button"
                onClick={() => toggleColor(cl)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#E8E1EE] border border-[#9380A7]/40 text-[11px] font-semibold text-[#292722] cursor-pointer"
              >
                <span>Color: {cl}</span>
                <X size={12} aria-hidden="true" />
              </button>
            ))}

            {(minPrice || maxPrice) && (
              <button
                type="button"
                onClick={() => applyPricePreset("", "")}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#E8E1EE] border border-[#9380A7]/40 text-[11px] font-semibold text-[#292722] cursor-pointer"
              >
                <span>
                  {minPrice ? formatUsd(Number(minPrice)) : "$0"} –{" "}
                  {maxPrice ? formatUsd(Number(maxPrice)) : "Any"}
                </span>
                <X size={12} aria-hidden="true" />
              </button>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5C574E] hover:text-[#292722] underline cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Right Controls: View Switcher (works on both Phone & Web) + Sort */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <div
              role="group"
              aria-label="Product layout view"
              className="inline-flex items-center border border-[#DED8CE] bg-[#FFFFFF]"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid-3")}
                aria-pressed={viewMode === "grid-3"}
                aria-label="Standard grid view"
                title="Grid view"
                className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${
                  viewMode === "grid-3"
                    ? "bg-[#292722] text-[#F8F7F4]"
                    : "text-[#5C574E] hover:text-[#292722]"
                }`}
              >
                <Grid2x2 size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid-4")}
                aria-pressed={viewMode === "grid-4"}
                aria-label="4-column compact grid view"
                title="4-column compact grid"
                className={`hidden md:flex w-10 h-10 items-center justify-center border-l border-[#DED8CE] transition-colors cursor-pointer ${
                  viewMode === "grid-4"
                    ? "bg-[#292722] text-[#F8F7F4]"
                    : "text-[#5C574E] hover:text-[#292722]"
                }`}
              >
                <Grid3x3 size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                aria-label="Detailed list view"
                title="List view"
                className={`w-10 h-10 flex items-center justify-center border-l border-[#DED8CE] transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-[#292722] text-[#F8F7F4]"
                    : "text-[#5C574E] hover:text-[#292722]"
                }`}
              >
                <LayoutList size={15} aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <label
                htmlFor="shop-sort-select"
                className="hidden sm:inline text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C574E]"
              >
                Sort
              </label>
              <select
                id="shop-sort-select"
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => {
                  const nextSort = e.target.value as SortOption;
                  setSortBy(nextSort);
                  updateUrlParams({ sort: nextSort });
                }}
                className="min-h-[40px] px-2.5 sm:px-3 py-1.5 bg-[#FFFFFF] border border-[#DED8CE] text-xs sm:text-sm text-[#292722] focus-visible:border-[#292722] cursor-pointer"
              >
                <option value="curated">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Top Rated</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
          <aside
            aria-label="Product filters"
            className="hidden lg:block sticky top-24 border border-[#DED8CE] bg-[#FFFFFF] p-5"
          >
            {renderFilterControls("desktop")}
          </aside>

          <div>
            {filteredProducts.length === 0 ? (
              <EmptyState
                eyebrow="No Matches"
                title="No products match your selected filters"
                description="Try removing a size, color, or price filter to see more items."
                action={
                  <Button variant="primary" onClick={handleClearFilters}>
                    Reset All Filters
                  </Button>
                }
              />
            ) : (
              <div className={gridClass}>
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    layout={viewMode === "list" ? "list" : "grid"}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Responsive Mobile Filter Drawer (<dialog>) */}
      <dialog
        ref={drawerRef}
        id="shop-filter-drawer"
        aria-label="Filter products"
        className="wb-filter-drawer"
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => setMobileFiltersOpen(false)}
        onClick={(event) => {
          if (
            drawerSheetRef.current &&
            !drawerSheetRef.current.contains(event.target as Node)
          ) {
            setMobileFiltersOpen(false);
          }
        }}
      >
        <div
          ref={drawerSheetRef}
          className="flex flex-col h-full p-5 sm:p-6"
          style={{
            paddingBottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
          }}
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#DED8CE]">
            <h2 className="m-0 text-sm font-semibold tracking-[0.16em] uppercase text-[#292722]">
              Filter Products
            </h2>
            <button
              type="button"
              autoFocus
              aria-label="Close filters"
              onClick={() => setMobileFiltersOpen(false)}
              className="inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#292722] hover:bg-[#EFECE6] cursor-pointer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto py-5">
            {renderFilterControls("mobile")}
          </div>
          <div className="pt-4 border-t border-[#DED8CE]">
            <Button
              variant="primary"
              className="w-full"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Show {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "Product" : "Products"}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
