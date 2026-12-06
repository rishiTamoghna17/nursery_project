"use client";

import { HeartOff } from "lucide-react";
import Link from "next/link";
import { getStockLabel, ProductPrice } from "@/components/catalogue-preview";
import { BotanicalPhoto } from "@/components/photo";
import { QuickAdd, usePreviewCart } from "@/components/preview-cart";
import { productHref } from "@/lib/home-content";

export function WishlistClient() {
  const { products, hydrated, savedIds, toggleWishlist } = usePreviewCart();
  const savedProducts = products.filter((plant) => savedIds.includes(plant.id));

  if (!hydrated) {
    return (
      <div className="empty-state">
        <p className="small-copy">Loading saved wishlist from this browser…</p>
      </div>
    );
  }

  if (savedProducts.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your preview wishlist is empty</h2>
        <p>
          Save plants or planters from any category page, product page, or the header Wishlist panel to compare them
          here. Saved items persist in this browser until customer accounts launch.
        </p>
        <div className="empty-actions">
          <Link href="/collections/all" className="button">
            Browse All Demo Plants
          </Link>
          <Link href="/#best-sellers" className="text-link">
            Explore Best Sellers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="small-copy wishlist-count-bar" role="status" aria-live="polite">
        {savedProducts.length} saved {savedProducts.length === 1 ? "item" : "items"} · Stored locally in this browser
        for preview
      </p>
      <ul className="wishlist-grid">
        {savedProducts.map((product) => {
          const stock = getStockLabel(product);
          return (
            <li key={product.id} className="product-card wishlist-card">
              <Link className="product-link" href={productHref(product.slug)}>
                <BotanicalPhoto
                  photo={product.images[0]}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="product-photo"
                />
                <h2 className="product-title">
                  <span>{product.name}</span>
                </h2>
              </Link>
              {product.botanicalName && (
                <p className="product-botanical">{product.botanicalName}</p>
              )}
              <p className="product-description">{product.shortDescription}</p>
              <div className="product-card-footer">
                <ProductPrice product={product} />
                <p className="product-status" data-sold-out={stock.soldOut || undefined}>
                  {stock.text}
                </p>
                <div className="wishlist-card-actions">
                  <QuickAdd product={product} />
                  <button
                    type="button"
                    className="button button-secondary"
                    aria-label={`Remove ${product.name} from wishlist`}
                    onClick={() => toggleWishlist(product)}
                  >
                    <HeartOff size={16} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
