"use client";

import { SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ProductCard } from "@/components/catalogue-preview";
import type {
  CatalogueResult,
  CollectionViewInfo,
  PlantType,
  PriceRangeKey,
  Product,
  SortOption,
  SuitableForTag,
  SunlightLevel,
} from "@/lib/catalogue/types";

type CollectionBrowserProps = {
  collection: CollectionViewInfo;
  products: readonly Product[];
  initialResult: CatalogueResult;
  pageSize?: number;
};

const PRICE_OPTIONS: readonly { value: PriceRangeKey; label: string }[] = [
  { value: "all", label: "All prices" },
  { value: "under-350", label: "Under ₹350" },
  { value: "350-550", label: "₹350 – ₹550" },
  { value: "above-550", label: "Above ₹550" },
];

const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

const SUNLIGHT_LABELS: Record<SunlightLevel, string> = {
  "bright-indirect": "Bright, indirect light",
  "full-sun": "Full sun",
  "partial-sun": "Partial sun",
  "low-to-bright": "Low to bright indirect light",
};

function parseCsvParam<T extends string>(raw: string | null): T[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((part) => part.trim())
    .filter((part): part is T => Boolean(part));
}

function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  if (range === "under-350") return price < 350;
  if (range === "350-550") return price >= 350 && price <= 550;
  if (range === "above-550") return price > 550;
  return true;
}

function sortItems(items: readonly Product[], sort: SortOption): Product[] {
  const copy = [...items];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "featured":
    default:
      return copy.sort(
        (a, b) =>
          Number(b.bestseller) - Number(a.bestseller) ||
          Number(b.featured) - Number(a.featured) ||
          Number(b.stockQuantity > 0) - Number(a.stockQuantity > 0) ||
          a.name.localeCompare(b.name),
      );
  }
}

export function CollectionBrowser({
  collection,
  products,
  initialResult,
  pageSize = 4,
}: CollectionBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sort = (searchParams.get("sort") as SortOption | null) ?? "featured";
  const priceRange = (searchParams.get("price") as PriceRangeKey | null) ?? "all";
  const selectedPlantTypes = useMemo(
    () => parseCsvParam<PlantType>(searchParams.get("type")),
    [searchParams],
  );
  const selectedSuitableFor = useMemo(
    () => parseCsvParam<SuitableForTag>(searchParams.get("suitable")),
    [searchParams],
  );
  const selectedSunlight = useMemo(
    () => parseCsvParam<SunlightLevel>(searchParams.get("sunlight")),
    [searchParams],
  );
  const inStockOnly = searchParams.get("inStock") === "1";
  const qParam = searchParams.get("q") ?? "";
  const pageParam = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const filterTriggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const pendingFocusIndexRef = useRef<number | null>(null);
  const sortId = useId();
  const searchId = useId();

  useEffect(() => {
    const dialog = drawerRef.current;
    if (drawerOpen && dialog && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog?.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  function updateQuery(
    updates: Record<string, string | null>,
    resetPage = true,
    pushHistory = true,
  ) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "all" || (key === "sort" && value === "featured")) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    if (resetPage) {
      next.delete("page");
    }
    const qs = next.toString();
    const target = qs ? `${pathname}?${qs}` : pathname;
    if (pushHistory) {
      router.push(target, { scroll: false });
    } else {
      router.replace(target, { scroll: false });
    }
  }

  function toggleCsvValue<T extends string>(key: string, current: readonly T[], value: T) {
    const exists = current.includes(value);
    const next = exists ? current.filter((item) => item !== value) : [...current, value];
    updateQuery({ [key]: next.length > 0 ? next.join(",") : null });
  }

  function clearAllFilters() {
    if (searchParams.toString()) {
      router.push(pathname, { scroll: false });
    }
  }

  const uniqueProducts = useMemo(() => {
    const seen = new Set<string>();
    const out: Product[] = [];
    for (const p of products) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        out.push(p);
      }
    }
    return out;
  }, [products]);

  const filtered = useMemo(() => {
    const normalizedQ = qParam.trim().toLowerCase();
    const matched = uniqueProducts.filter((product) => {
      if (normalizedQ) {
        const hay = `${product.name} ${product.botanicalName ?? ""} ${product.shortDescription} ${product.sunlightLabel ?? ""} ${product.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(normalizedQ)) return false;
      }
      if (!matchesPriceRange(product.price, priceRange)) return false;
      if (
        selectedPlantTypes.length > 0 &&
        !selectedPlantTypes.some((pt) => product.plantTypes.includes(pt))
      ) {
        return false;
      }
      if (
        selectedSuitableFor.length > 0 &&
        !selectedSuitableFor.every((trait) => product.suitableFor.includes(trait))
      ) {
        return false;
      }
      if (
        selectedSunlight.length > 0 &&
        (!product.sunlight || !selectedSunlight.includes(product.sunlight))
      ) {
        return false;
      }
      if (inStockOnly && product.stockQuantity <= 0) return false;
      return true;
    });
    return sortItems(matched, sort);
  }, [
    uniqueProducts,
    qParam,
    priceRange,
    selectedPlantTypes,
    selectedSuitableFor,
    selectedSunlight,
    inStockOnly,
    sort,
  ]);

  const visibleCount = Math.min(filtered.length, pageParam * pageSize);
  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    const focusIdx = pendingFocusIndexRef.current;
    if (focusIdx !== null && visibleItems.length > focusIdx) {
      pendingFocusIndexRef.current = null;
      const cards = gridRef.current?.querySelectorAll<HTMLAnchorElement>(".product-link");
      cards?.[focusIdx]?.focus();
    }
  }, [visibleItems.length]);

  const activeFilters: { key: string; label: string; onClear: () => void }[] = [];
  if (qParam.trim()) {
    activeFilters.push({
      key: "q",
      label: `Search: “${qParam.trim()}”`,
      onClear: () => updateQuery({ q: null }),
    });
  }
  for (const pt of selectedPlantTypes) {
    const label = initialResult.availablePlantTypes.find((t) => t.value === pt)?.label ?? pt;
    activeFilters.push({
      key: `type-${pt}`,
      label,
      onClear: () => toggleCsvValue("type", selectedPlantTypes, pt),
    });
  }
  for (const trait of selectedSuitableFor) {
    const label = initialResult.availableSuitableFor.find((t) => t.value === trait)?.label ?? trait;
    activeFilters.push({
      key: `suitable-${trait}`,
      label,
      onClear: () => toggleCsvValue("suitable", selectedSuitableFor, trait),
    });
  }
  for (const sun of selectedSunlight) {
    const label = SUNLIGHT_LABELS[sun] ?? sun;
    activeFilters.push({
      key: `sunlight-${sun}`,
      label,
      onClear: () => toggleCsvValue("sunlight", selectedSunlight, sun),
    });
  }
  if (priceRange !== "all") {
    const label = PRICE_OPTIONS.find((opt) => opt.value === priceRange)?.label ?? priceRange;
    activeFilters.push({ key: "price", label, onClear: () => updateQuery({ price: null }) });
  }
  if (inStockOnly) {
    activeFilters.push({ key: "inStock", label: "In stock only", onClear: () => updateQuery({ inStock: null }) });
  }

  function renderFilterControls(scope: "sidebar" | "drawer") {
    return (
      <div className="filter-groups">
        <div className="filter-group">
          <label htmlFor={`${searchId}-${scope}`} className="filter-group-title">
            Search in {collection.title}
          </label>
          <div className="filter-search-row">
            <input
              id={`${searchId}-${scope}`}
              type="search"
              autoComplete="off"
              placeholder="Filter by name…"
              value={qParam}
              onChange={(event) => {
                const value = event.target.value;
                updateQuery({ q: value.trim() ? value : null }, true, false);
              }}
            />
          </div>
        </div>

        {initialResult.availablePlantTypes.length > 0 && (
          <fieldset className="filter-group">
            <legend className="filter-group-title">Plant Type</legend>
            <div className="filter-options">
              {initialResult.availablePlantTypes.map((facet) => (
                <label key={facet.value} className="filter-option">
                  <input
                    type="checkbox"
                    checked={selectedPlantTypes.includes(facet.value)}
                    onChange={() => toggleCsvValue("type", selectedPlantTypes, facet.value)}
                  />
                  <span>
                    {facet.label} <span className="small-copy">({facet.count})</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {initialResult.availableSuitableFor.length > 0 && (
          <fieldset className="filter-group">
            <legend className="filter-group-title">Suitable For</legend>
            <div className="filter-options">
              {initialResult.availableSuitableFor.map((facet) => (
                <label key={facet.value} className="filter-option">
                  <input
                    type="checkbox"
                    checked={selectedSuitableFor.includes(facet.value)}
                    onChange={() => toggleCsvValue("suitable", selectedSuitableFor, facet.value)}
                  />
                  <span>
                    {facet.label} <span className="small-copy">({facet.count})</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {initialResult.availableSunlight.length > 0 && (
          <fieldset className="filter-group">
            <legend className="filter-group-title">Sunlight</legend>
            <div className="filter-options">
              {initialResult.availableSunlight.map((facet) => (
                <label key={facet.value} className="filter-option">
                  <input
                    type="checkbox"
                    checked={selectedSunlight.includes(facet.value)}
                    onChange={() => toggleCsvValue("sunlight", selectedSunlight, facet.value)}
                  />
                  <span>
                    {SUNLIGHT_LABELS[facet.value]} <span className="small-copy">({facet.count})</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <fieldset className="filter-group">
          <legend className="filter-group-title">Price (Demo INR)</legend>
          <div className="filter-options">
            {PRICE_OPTIONS.map((option) => (
              <label key={option.value} className="filter-option">
                <input
                  type="radio"
                  name={`price-${scope}`}
                  value={option.value}
                  checked={priceRange === option.value}
                  onChange={() => updateQuery({ price: option.value })}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="filter-group">
          <legend className="filter-group-title">Availability</legend>
          <label className="filter-option">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => updateQuery({ inStock: event.target.checked ? "1" : null })}
            />
            <span>In stock only (demo)</span>
          </label>
        </fieldset>

        {activeFilters.length > 0 && (
          <button type="button" className="button button-secondary filter-reset-btn" onClick={clearAllFilters}>
            Clear All Filters ({activeFilters.length})
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="section shell collection-layout" aria-labelledby="collection-products-heading">
      <aside className="collection-sidebar" aria-label="Filter collection">
        <div className="sidebar-header">
          <h2>Filter</h2>
          {activeFilters.length > 0 && (
            <button type="button" className="text-link" onClick={clearAllFilters}>
              Clear All
            </button>
          )}
        </div>
        {renderFilterControls("sidebar")}
      </aside>

      <div className="collection-main">
        <h2 id="collection-products-heading" className="sr-only">
          {collection.title} items
        </h2>
        <div className="collection-toolbar">
          <div className="toolbar-left">
            <button
              ref={filterTriggerRef}
              type="button"
              className="button button-secondary mobile-filter-btn"
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <SlidersHorizontal size={16} aria-hidden="true" />
              <span>
                Filters{activeFilters.length > 0 ? ` (${activeFilters.length})` : ""}
              </span>
            </button>
            <p className="collection-count" role="status" aria-live="polite">
              Showing {visibleItems.length} of {filtered.length} demo{" "}
              {filtered.length === 1 ? "item" : "items"}
              {activeFilters.length > 0 && filtered.length !== uniqueProducts.length
                ? ` (${uniqueProducts.length} in ${collection.title})`
                : ""}
            </p>
          </div>

          <div className="sort-control">
            <label htmlFor={sortId}>Sort by</label>
            <select
              id={sortId}
              value={sort}
              onChange={(event) => updateQuery({ sort: event.target.value })}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeFilters.length > 0 && (
          <div className="active-chips" aria-label="Active filters">
            {activeFilters.map((chip) => (
              <button
                key={chip.key}
                type="button"
                className="filter-chip"
                onClick={chip.onClear}
                aria-label={`Remove ${chip.label} filter`}
              >
                <span>{chip.label}</span>
                <X size={14} aria-hidden="true" />
              </button>
            ))}
            <button type="button" className="text-link" onClick={clearAllFilters}>
              Clear All Filters
            </button>
          </div>
        )}

        {visibleItems.length > 0 ? (
          <>
            <ul ref={gridRef} className="collection-product-grid">
              {visibleItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ul>

            {filtered.length > pageSize && (
              <div className="collection-pagination">
                <p className="small-copy" role="status" aria-live="polite">
                  Viewing {visibleItems.length} of {filtered.length} matching demo items
                </p>
                {hasMore ? (
                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={() => {
                      pendingFocusIndexRef.current = visibleItems.length;
                      updateQuery({ page: String(pageParam + 1) }, false);
                    }}
                  >
                    Load More Demo Plants ({Math.min(pageSize, filtered.length - visibleItems.length)} more)
                  </button>
                ) : (
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => updateQuery({ page: null }, false)}
                  >
                    Show Fewer ({pageSize})
                  </button>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <h3>No demo plants match these filters</h3>
            <p>
              Your active filter combination returned 0 results in {collection.title}. Reset filters to see all{" "}
              {uniqueProducts.length} demo items here, or browse the full demo catalogue.
            </p>
            <div className="empty-actions">
              <button type="button" className="button" onClick={clearAllFilters}>
                Clear All Filters
              </button>
              <Link href="/collections/all" className="text-link">
                Browse All Demo Plants
              </Link>
            </div>
          </div>
        )}
      </div>

      <dialog
        ref={drawerRef}
        className="tool-dialog filter-drawer"
        aria-labelledby="mobile-filter-title"
        onClose={() => {
          setDrawerOpen(false);
          filterTriggerRef.current?.focus({ preventScroll: true });
        }}
      >
        <div className="dialog-heading">
          <h2 id="mobile-filter-title">Filter {collection.title}</h2>
          <button
            type="button"
            aria-label="Close filters"
            className="icon-button"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        {renderFilterControls("drawer")}
        <div className="drawer-footer">
          <button type="button" className="button" onClick={() => setDrawerOpen(false)}>
            View {filtered.length} {filtered.length === 1 ? "Item" : "Items"}
          </button>
        </div>
      </dialog>
    </section>
  );
}
