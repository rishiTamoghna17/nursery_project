"use client";

import { Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CartContents, usePreviewCart } from "@/components/preview-cart";
import {
  categories,
  collections,
  collectionHref,
  formatPrice,
  productHref,
} from "@/lib/home-content";
import { careGuides } from "@/lib/learn/guides";

type SearchEntry = {
  label: string;
  meta: string;
  href: string;
  keywords: string;
};

const categoryEntries: SearchEntry[] = categories.map((item) => ({
  label: item.name,
  meta: "Category",
  href: collectionHref(item.slug),
  keywords: `${item.description} ${item.legacyId} ${item.slug}`,
}));

const collectionEntries: SearchEntry[] = collections.map((item) => ({
  label: item.title,
  meta: "Featured Collection",
  href: collectionHref(item.slug),
  keywords: item.description,
}));

const guideEntries: SearchEntry[] = careGuides.map((guide) => ({
  label: guide.title,
  meta: "Care Guide",
  href: `/learn/${guide.slug}`,
  keywords: `${guide.topic} ${guide.summary} ${guide.intro}`,
}));

const staticEntries: SearchEntry[] = [
  ...categoryEntries,
  ...collectionEntries,
  ...guideEntries,
];

const tools = [
  { id: "search", label: "Search", icon: Search },
  { id: "account", label: "Account", icon: UserRound },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "bag", label: "Shopping Bag", icon: ShoppingBag },
] as const;

type Panel = (typeof tools)[number]["id"] | "menu";

export function StorefrontTools({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { products, totalItems, savedIds, toggleWishlist } = usePreviewCart();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [query, setQuery] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const didNavigate = useRef(false);

  useEffect(() => {
    const element = dialog.current;
    if (panel && element && !element.open) {
      element.showModal();
      if (panel === "search") search.current?.focus();
    }
  }, [panel]);

  function close() {
    dialog.current?.close();
  }

  function followLink(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    didNavigate.current = true;
    close();
  }

  const entries: SearchEntry[] = [
    ...products.map((item) => ({
      label: item.name,
      meta: `${formatPrice(item.price)} · ${item.stockQuantity > 0 ? `${item.isDemo ? "Demo · " : ""}In stock` : `${item.isDemo ? "Demo · " : ""}Sold out`}`,
      href: productHref(item.slug),
      keywords: `${item.botanicalName ?? ""} ${item.shortDescription} ${item.sunlightLabel ?? ""} ${item.tags.join(" ")}`,
    })),
    ...staticEntries,
  ];

  const searchTerm = query.trim().toLowerCase();
  const results = searchTerm
    ? entries.filter((entry) => `${entry.label} ${entry.keywords}`.toLowerCase().includes(searchTerm))
    : categoryEntries;

  function handleSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (results.length > 0) {
      const topHit = results[0];
      didNavigate.current = true;
      close();
      router.push(topHit.href);
    }
  }

  function getToolAriaLabel(id: (typeof tools)[number]["id"], label: string) {
    if (id === "wishlist") {
      return savedIds.length ? `Wishlist, ${savedIds.length} saved` : "Wishlist";
    }
    if (id === "bag") {
      return totalItems ? `Shopping Bag, ${totalItems} ${totalItems === 1 ? "item" : "items"}` : "Shopping Bag";
    }
    return label;
  }

  function getBadgeCount(id: (typeof tools)[number]["id"]) {
    if (id === "wishlist") return savedIds.length;
    if (id === "bag") return totalItems;
    return 0;
  }

  return (
    <>
      <div className="header-menu">
        <button
          className="icon-button"
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={(event) => {
            trigger.current = event.currentTarget;
            didNavigate.current = false;
            setPanel("menu");
          }}
        >
          <Menu aria-hidden="true" size={21} />
        </button>
      </div>
      {children}
      <div className="header-tools" aria-label="Storefront tools">
        {tools.map(({ id, label, icon: Icon }) => {
          const badge = getBadgeCount(id);
          return (
            <button
              key={id}
              className="icon-button"
              type="button"
              aria-label={getToolAriaLabel(id, label)}
              aria-haspopup="dialog"
              onClick={(event) => {
                trigger.current = event.currentTarget;
                didNavigate.current = false;
                setPanel(id);
              }}
            >
              <Icon aria-hidden="true" size={20} strokeWidth={1.55} />
              {badge > 0 && (
                <span className="tool-badge" aria-hidden="true">
                  {badge > 99 ? "99+" : badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialog}
        className="tool-dialog"
        aria-labelledby="tool-title"
        onClose={() => {
          setPanel(null);
          setQuery("");
          if (!didNavigate.current) {
            trigger.current?.focus({ preventScroll: true });
          }
          didNavigate.current = false;
        }}
      >
        <div className="dialog-heading">
          <h2 id="tool-title">
            {panel === "menu" ? "Browse the Nursery" : tools.find((tool) => tool.id === panel)?.label}
          </h2>
          <button type="button" aria-label="Close panel" className="icon-button" onClick={close}>
            <X aria-hidden="true" size={22} />
          </button>
        </div>

        {panel === "search" && (
          <form onSubmit={handleSearchSubmit}>
            <label htmlFor="preview-search">Find a plant, category, collection, or guide</label>
            <div className="search-input-row">
              <input
                ref={search}
                id="preview-search"
                name="q"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try “pothos” or “watering”…"
              />
              {query && (
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={() => {
                    setQuery("");
                    search.current?.focus();
                  }}
                >
                  Clear
                </button>
              )}
            </div>
            <p className="small-copy" role="status">
              {!searchTerm
                ? "Browse categories or search demo plants and care guides."
                : results.length
                  ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query.trim()}”`
                  : `No matches for “${query.trim()}”. Try another plant name or pick a category below.`}
            </p>
            {results.length > 0 ? (
              <ul className="dialog-list">
                {results.map((item) => (
                  <li key={`${item.meta}-${item.href}`}>
                    <Link href={item.href} onClick={followLink} className="search-result-link">
                      <span>{item.label}</span>
                      <span className="small-copy">{item.meta}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="dialog-list">
                <li>
                  <Link href="/collections/all" onClick={followLink}>
                    View All Demo Plants
                  </Link>
                </li>
                {categoryEntries.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={followLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </form>
        )}

        {panel === "menu" && (
          <nav aria-label="Mobile navigation">
            <ul className="dialog-list">
              <li>
                <Link href="/" onClick={followLink}>Home</Link>
              </li>
              {categoryEntries.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={followLink}>{item.label}</Link>
                </li>
              ))}
              {collectionEntries.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={followLink}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/collections/all" onClick={followLink}>All Demo Plants</Link>
              </li>
              <li>
                <Link href="/learn" onClick={followLink}>Learning Centre (Care Guides)</Link>
              </li>
              <li>
                <Link href="/cart" onClick={followLink}>Demo Cart ({totalItems})</Link>
              </li>
              <li>
                <Link href="/wishlist" onClick={followLink}>Wishlist ({savedIds.length})</Link>
              </li>
              <li>
                <Link href="/account" onClick={followLink}>Account Preview</Link>
              </li>
              <li>
                <Link href="/about" onClick={followLink}>About &amp; Contact</Link>
              </li>
            </ul>
          </nav>
        )}

        {panel === "account" && (
          <div className="account-panel">
            <p>
              Customer sign-in, saved addresses, and live order tracking are preview layouts until the commerce
              backend is connected.
            </p>
            <div className="bag-drawer-actions">
              <Link href="/account" className="button" onClick={followLink}>
                Open Account Preview
              </Link>
              <Link href="/collections/all" className="button button-secondary" onClick={followLink}>
                Browse Plants
              </Link>
            </div>
            <ul className="dialog-list">
              <li>
                <Link href="/wishlist" onClick={followLink}>Open Wishlist ({savedIds.length})</Link>
              </li>
              <li>
                <Link href="/cart" onClick={followLink}>Open Demo Cart ({totalItems})</Link>
              </li>
              <li>
                <Link href="/learn" onClick={followLink}>Learning Centre</Link>
              </li>
            </ul>
          </div>
        )}

        {panel === "bag" && (
          <CartContents
            onNavigate={() => {
              didNavigate.current = true;
              close();
            }}
          />
        )}

        {panel === "wishlist" && (
          <>
            <p className="small-copy">
              {savedIds.length
                ? `${savedIds.length} ${savedIds.length === 1 ? "plant" : "plants"} saved in this browser. Account sync opens with the live store.`
                : "Nothing saved yet. Select a heart below or on a product page to save demo items."}
            </p>
            <div className="bag-drawer-actions">
              <Link href="/wishlist" className="button button-secondary" onClick={followLink}>
                Open Full Wishlist
              </Link>
            </div>
            <ul className="dialog-list">
              {products.map((plant) => {
                const isPlantSaved = savedIds.includes(plant.id);
                return (
                  <li className="wishlist-row" key={plant.id}>
                    <Link href={productHref(plant.slug)} onClick={followLink}>
                      <span>{plant.name}</span>
                      <span className="small-copy"> · {formatPrice(plant.price)}</span>
                    </Link>
                    <button
                      type="button"
                      className="icon-button"
                      aria-pressed={isPlantSaved}
                      aria-label={isPlantSaved ? `Remove ${plant.name} from wishlist` : `Save ${plant.name} to wishlist`}
                      onClick={() => toggleWishlist(plant)}
                    >
                      <Heart aria-hidden="true" size={19} fill={isPlantSaved ? "currentColor" : "none"} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </dialog>
    </>
  );
}
