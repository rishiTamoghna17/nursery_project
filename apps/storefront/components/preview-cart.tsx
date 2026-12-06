"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { createContext, useContext, useEffect, useState } from "react";
import { formatPrice, productHref, type PlantId, type Product } from "@/lib/home-content";

const CART_STORAGE_KEY = "nursery-preview-bag";
const WISHLIST_STORAGE_KEY = "nursery-preview-wishlist";

type StoreState = {
  quantities: Record<string, number>;
  savedIds: PlantId[];
  notice: string;
};

type StoreContextValue = StoreState & {
  products: readonly Product[];
  hydrated: boolean;
  totalItems: number;
  sellingSubtotal: number;
  mrpSubtotal: number;
  discountTotal: number;
  change: (product: Product, delta: number) => void;
  removeItem: (product: Product) => void;
  clearBag: () => void;
  toggleWishlist: (product: Product) => void;
  isSaved: (id: PlantId) => boolean;
};

const CartContext = createContext<StoreContextValue | null>(null);

function readStoredBag(products: readonly Product[]): Record<string, number> {
  try {
    const raw =
      window.localStorage.getItem(CART_STORAGE_KEY) ??
      window.sessionStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const next: Record<string, number> = {};
    for (const plant of products) {
      const val = parsed[plant.id];
      if (typeof val === "number" && Number.isInteger(val) && val > 0) {
        next[plant.id] = Math.min(plant.stockQuantity, val);
      }
    }
    return next;
  } catch {
    return {};
  }
}

function readStoredWishlist(products: readonly Product[]): PlantId[] {
  try {
    const raw =
      window.localStorage.getItem(WISHLIST_STORAGE_KEY) ??
      window.sessionStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(products.map((p) => p.id));
    return parsed.filter((id): id is PlantId => typeof id === "string" && validIds.has(id));
  } catch {
    return [];
  }
}

export function PreviewCart({
  children,
  products,
}: {
  children: React.ReactNode;
  products: readonly Product[];
}) {
  const [state, setState] = useState<StoreState>({ quantities: {}, savedIds: [], notice: "" });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const quantities = readStoredBag(products);
    const savedIds = readStoredWishlist(products);
    // Hydrate visit-scoped preview state after mount so SSR and initial client markup match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState((prev) => ({ ...prev, quantities, savedIds }));
    setHydrated(true);
  }, [products]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.quantities));
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.savedIds));
    } catch {
      // Ignore storage quota / privacy mode errors.
    }
  }, [hydrated, state.quantities, state.savedIds]);

  function change(product: Product, delta: number) {
    setState((prev) => {
      const current = prev.quantities[product.id] ?? 0;
      const next = Math.min(product.stockQuantity, Math.max(0, current + delta));
      if (next === current) return prev;
      const updated = { ...prev.quantities };
      if (next === 0) {
        delete updated[product.id];
      } else {
        updated[product.id] = next;
      }
      const count = Object.values(updated).reduce((total, quantity) => total + quantity, 0);
      return {
        ...prev,
        quantities: updated,
        notice: `${next > current ? "Added" : "Removed"} ${product.name}. ${count} ${count === 1 ? "item" : "items"} in your demo bag.`,
      };
    });
  }

  function removeItem(product: Product) {
    setState((prev) => {
      if (!(product.id in prev.quantities)) return prev;
      const updated = { ...prev.quantities };
      delete updated[product.id];
      const count = Object.values(updated).reduce((total, quantity) => total + quantity, 0);
      return {
        ...prev,
        quantities: updated,
        notice: `Removed ${product.name}. ${count} ${count === 1 ? "item" : "items"} in your demo bag.`,
      };
    });
  }

  function clearBag() {
    setState((prev) => ({
      ...prev,
      quantities: {},
      notice: "Cleared your demo bag.",
    }));
  }

  function toggleWishlist(product: Product) {
    setState((prev) => {
      const wasSaved = prev.savedIds.includes(product.id);
      const nextSaved = wasSaved
        ? prev.savedIds.filter((id) => id !== product.id)
        : [...prev.savedIds, product.id];
      return {
        ...prev,
        savedIds: nextSaved,
        notice: wasSaved
          ? `Removed ${product.name} from your preview wishlist.`
          : `Saved ${product.name} to your preview wishlist.`,
      };
    });
  }

  function isSaved(id: PlantId) {
    return state.savedIds.includes(id);
  }

  const totalItems = Object.values(state.quantities).reduce((sum, quantity) => sum + quantity, 0);
  const bagProducts = products.filter((plant) => (state.quantities[plant.id] ?? 0) > 0);
  const sellingSubtotal = bagProducts.reduce(
    (sum, plant) => sum + plant.price * (state.quantities[plant.id] ?? 0),
    0,
  );
  const mrpSubtotal = bagProducts.reduce(
    (sum, plant) => sum + (plant.compareAtPrice ?? plant.price) * (state.quantities[plant.id] ?? 0),
    0,
  );
  const discountTotal = Math.max(0, mrpSubtotal - sellingSubtotal);

  return (
    <CartContext.Provider
      value={{
        ...state,
        products,
        hydrated,
        totalItems,
        sellingSubtotal,
        mrpSubtotal,
        discountTotal,
        change,
        removeItem,
        clearBag,
        toggleWishlist,
        isSaved,
      }}
    >
      {children}
      <p className="sr-only" role="status" aria-atomic="true">{state.notice}</p>
    </CartContext.Provider>
  );
}

export function usePreviewCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("Preview cart controls require PreviewCart.");
  return cart;
}

export function QuickAdd({ product }: { product: Product }) {
  const { quantities, change } = usePreviewCart();
  const quantity = quantities[product.id] ?? 0;
  const soldOut = product.stockStatus === "out_of_stock" || product.stockQuantity <= 0;
  const limit = !soldOut && quantity >= product.stockQuantity;
  const label = soldOut
    ? "Sold Out"
    : limit
      ? `Max (${quantity})`
      : quantity
        ? `In Bag · ${quantity} (+1)`
        : "Quick Add";

  const accessibleLabel = soldOut
    ? `Sold out — ${product.name}`
    : limit
      ? `Maximum demo stock of ${quantity} in bag for ${product.name}`
      : quantity
        ? `Add another ${product.name} to demo bag (${quantity} currently in bag)`
        : `Quick add ${product.name} to demo bag`;

  return (
    <button
      type="button"
      className="button quick-add"
      disabled={soldOut}
      aria-disabled={limit || undefined}
      aria-label={accessibleLabel}
      onClick={() => {
        if (!limit && !soldOut) change(product, 1);
      }}
    >
      {label}
    </button>
  );
}

export function CardWishlistButton({ product }: { product: Product }) {
  const { isSaved, toggleWishlist } = usePreviewCart();
  const saved = isSaved(product.id);
  return (
    <button
      type="button"
      className="icon-button card-wishlist-btn"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      onClick={() => toggleWishlist(product)}
    >
      <Heart aria-hidden="true" size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

export function WishlistToggle({ product }: { product: Product }) {
  const { isSaved, toggleWishlist } = usePreviewCart();
  const saved = isSaved(product.id);
  return (
    <button
      type="button"
      className="button button-secondary"
      aria-pressed={saved}
      onClick={() => toggleWishlist(product)}
    >
      <Heart aria-hidden="true" size={17} fill={saved ? "currentColor" : "none"} />
      <span>{saved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
    </button>
  );
}

export function CartContents({ onNavigate }: { onNavigate?: () => void }) {
  const { products, quantities, change, clearBag, totalItems, sellingSubtotal } = usePreviewCart();
  const items = products.filter((plant) => (quantities[plant.id] ?? 0) > 0);

  return (
    <>
      <p>
        {items.length
          ? "Demo bag saved locally in this browser. Live inventory reservation and checkout open with Medusa."
          : "Your demo bag is empty. Use Quick Add on any plant card to try adding demo items."}
      </p>
      {items.length === 0 && (
        <Link href="/collections/all" className="button" onClick={onNavigate}>
          Browse Demo Plants
        </Link>
      )}
      {items.length > 0 && (
        <ul className="dialog-list">
          {items.map((plant, index) => {
            const quantity = quantities[plant.id];
            const atLimit = quantity >= plant.stockQuantity;
            return (
              <li key={plant.id} className="bag-row">
                <div>
                  <Link href={productHref(plant.slug)} onClick={onNavigate} className="inline-link">
                    {plant.name}
                  </Link>
                  <p className="small-copy">
                    {formatPrice(plant.price)} each · {formatPrice(plant.price * quantity)}
                  </p>
                </div>
                <div className="bag-counter" role="group" aria-label={`Quantity for ${plant.name}`}>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Decrease ${plant.name} quantity`}
                    onClick={(event) => {
                      if (quantity === 1) {
                        const dialog = event.currentTarget.closest("dialog");
                        const next = dialog?.querySelectorAll<HTMLButtonElement>(".bag-counter button")[index ? (index - 1) * 2 : 2];
                        (next ?? dialog?.querySelector<HTMLButtonElement>(".dialog-heading button"))?.focus();
                      }
                      change(plant, -1);
                    }}
                  >
                    −
                  </button>
                  <span className="bag-qty">{quantity}</span>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Increase ${plant.name} quantity`}
                    aria-disabled={atLimit || undefined}
                    onClick={() => {
                      if (!atLimit) change(plant, 1);
                    }}
                  >
                    +
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <div className="bag-footer">
        <p className="bag-total" role="status" aria-atomic="true">
          {items.length
            ? `${totalItems} ${totalItems === 1 ? "item" : "items"} · Demo subtotal ${formatPrice(sellingSubtotal)}`
            : "Demo subtotal ₹0"}
        </p>
        {items.length > 0 && (
          <button type="button" className="text-link" onClick={clearBag}>
            Clear Demo Bag
          </button>
        )}
      </div>
      {items.length > 0 && (
        <div className="bag-drawer-actions">
          <Link href="/cart" className="button button-secondary" onClick={onNavigate}>
            View Cart
          </Link>
          <Link href="/checkout" className="button" onClick={onNavigate}>
            Checkout Prototype
          </Link>
        </div>
      )}
    </>
  );
}
