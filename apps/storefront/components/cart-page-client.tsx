"use client";

import { ArrowRight, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { BotanicalPhoto } from "@/components/photo";
import { usePreviewCart } from "@/components/preview-cart";
import { formatPrice, productHref } from "@/lib/home-content";

export function CartPageClient() {
  const {
    products,
    hydrated,
    quantities,
    totalItems,
    sellingSubtotal,
    mrpSubtotal,
    discountTotal,
    change,
    removeItem,
    clearBag,
  } = usePreviewCart();

  const headingRef = useRef<HTMLHeadingElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const items = products.filter((plant) => (quantities[plant.id] ?? 0) > 0);

  function focusAfterRemoval(removingLastItem: boolean) {
    window.requestAnimationFrame(() => {
      if (removingLastItem) {
        headingRef.current?.focus();
      } else {
        statusRef.current?.focus();
      }
    });
  }

  if (!hydrated) {
    return (
      <div className="empty-state">
        <p className="small-copy">Loading demo cart from this browser…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2 ref={headingRef} tabIndex={-1}>Your demo bag is empty</h2>
        <p>
          Browse our sample plant categories or Best Sellers to add items and test quantity updates and checkout
          validation. No real stock is held in this preview.
        </p>
        <div className="empty-actions">
          <Link href="/collections/all" className="button">
            Continue Shopping
          </Link>
          <Link href="/#best-sellers" className="text-link">
            Browse Best Sellers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div className="cart-items-col">
        <div className="cart-toolbar">
          <p ref={statusRef} tabIndex={-1} className="small-copy" role="status" aria-live="polite">
            {totalItems} {totalItems === 1 ? "demo item" : "demo items"} in bag · Saved locally in this browser
          </p>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              clearBag();
              window.requestAnimationFrame(() => headingRef.current?.focus());
            }}
          >
            Clear Demo Bag
          </button>
        </div>

        <ul className="cart-list">
          {items.map((plant) => {
            const quantity = quantities[plant.id];
            const atLimit = quantity >= plant.stockQuantity;
            const mrp =
              plant.compareAtPrice && plant.compareAtPrice > plant.price
                ? plant.compareAtPrice
                : null;
            return (
              <li key={plant.id} className="cart-item-row">
                <Link href={productHref(plant.slug)} className="cart-thumb-link">
                  <BotanicalPhoto
                    photo={plant.images[0]}
                    sizes="120px"
                    className="cart-thumb-photo"
                  />
                </Link>

                <div className="cart-item-details">
                  <div className="cart-item-header">
                    <div>
                      <h2>
                        <Link href={productHref(plant.slug)} className="inline-link">
                          {plant.name}
                        </Link>
                      </h2>
                      {plant.botanicalName && (
                        <p className="product-botanical">{plant.botanicalName}</p>
                      )}
                    </div>
                    <strong className="cart-line-total">
                      {formatPrice(plant.price * quantity)}
                    </strong>
                  </div>

                  <div className="product-price">
                    <span className="price-current">{formatPrice(plant.price)} each</span>
                    {mrp && (
                      <del className="price-mrp">{formatPrice(mrp)}</del>
                    )}
                  </div>
                  <p className="small-copy">
                    Demo stock limit: {plant.stockQuantity} available in preview
                  </p>

                  <div className="cart-item-controls">
                    <div className="bag-counter" role="group" aria-label={`Quantity for ${plant.name}`}>
                      <button
                        type="button"
                        className="icon-button"
                        aria-label={`Decrease ${plant.name} quantity`}
                        onClick={() => {
                          if (quantity === 1) focusAfterRemoval(items.length === 1);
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

                    <button
                      type="button"
                      className="text-link cart-remove-btn"
                      onClick={() => {
                        focusAfterRemoval(items.length === 1);
                        removeItem(plant);
                      }}
                    >
                      <Trash2 size={15} aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="cart-summary-card" aria-labelledby="cart-summary-title">
        <h2 id="cart-summary-title">Demo Order Summary</h2>
        <dl className="summary-rows">
          {discountTotal > 0 && (
            <>
              <div className="summary-row">
                <dt>Demo MRP total</dt>
                <dd>{formatPrice(mrpSubtotal)}</dd>
              </div>
              <div className="summary-row summary-discount">
                <dt>Demo MRP discount</dt>
                <dd>−{formatPrice(discountTotal)}</dd>
              </div>
            </>
          )}
          <div className="summary-row">
            <dt>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</dt>
            <dd>{formatPrice(sellingSubtotal)}</dd>
          </div>
          <div className="summary-row">
            <dt>Estimated shipping (placeholder)</dt>
            <dd>Pending Shipmozo rates</dd>
          </div>
          <div className="summary-row summary-total">
            <dt>Illustrative total</dt>
            <dd>{formatPrice(sellingSubtotal)}</dd>
          </div>
        </dl>

        <p className="small-copy">
          Shipping charges, serviceable PIN codes, and tax details will be calculated when Shipmozo and Medusa are
          connected.
        </p>

        <div className="summary-actions">
          <Link href="/checkout" className="button summary-primary-btn">
            <span>Proceed to Checkout Prototype</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/collections/all" className="button button-secondary summary-secondary-btn">
            Continue Shopping
          </Link>
        </div>
      </aside>
    </div>
  );
}
