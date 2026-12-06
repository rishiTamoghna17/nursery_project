"use client";

import { useId, useRef, useState } from "react";
import { usePreviewCart, WishlistToggle } from "@/components/preview-cart";
import type { Product } from "@/lib/catalogue/types";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const { quantities, change } = usePreviewCart();
  const inBag = quantities[product.id] ?? 0;
  const soldOut = product.stockStatus === "out_of_stock" || product.stockQuantity <= 0;
  const remaining = Math.max(0, product.stockQuantity - inBag);
  const [selectedQty, setSelectedQty] = useState(1);
  const [feedback, setFeedback] = useState("");

  const maxAddable = Math.max(1, remaining);
  const clampedQty = Math.min(selectedQty, maxAddable);

  function handleAdd() {
    if (soldOut || remaining <= 0) return;
    change(product, clampedQty);
    setFeedback(
      `Added ${clampedQty} ${product.name} to your demo bag (${inBag + clampedQty} total in bag for this session).`,
    );
    setSelectedQty(1);
  }

  return (
    <div className="pdp-purchase-panel">
      <div className="pdp-qty-row">
        <span className="pdp-qty-label" id={`qty-label-${product.id}`}>
          Quantity
        </span>
        <div
          className="bag-counter"
          role="group"
          aria-labelledby={`qty-label-${product.id}`}
        >
          <button
            type="button"
            className="icon-button"
            aria-label={`Decrease quantity of ${product.name}`}
            disabled={soldOut || clampedQty <= 1}
            onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
          >
            −
          </button>
          <span className="bag-qty">{soldOut || remaining <= 0 ? 0 : clampedQty}</span>
          <button
            type="button"
            className="icon-button"
            aria-label={`Increase quantity of ${product.name}`}
            disabled={soldOut || remaining <= 0 || clampedQty >= maxAddable}
            onClick={() => setSelectedQty((q) => Math.min(maxAddable, q + 1))}
          >
            +
          </button>
        </div>
        {inBag > 0 && (
          <span className="small-copy">
            {inBag} in demo bag
          </span>
        )}
      </div>

      <div className="pdp-action-row">
        <button
          type="button"
          className="button pdp-add-btn"
          disabled={soldOut || remaining <= 0}
          onClick={handleAdd}
        >
          {soldOut
            ? "Currently Sold Out"
            : remaining <= 0
              ? `Demo Stock Limit Reached (${inBag})`
              : `Add to Demo Bag · ${clampedQty}`}
        </button>
        <WishlistToggle product={product} />
      </div>

      <p className="small-copy" role="status" aria-live="polite">
        {feedback ||
          "Demo bag state is stored for this browser visit only. No real order is placed or stock reserved."}
      </p>
    </div>
  );
}

const PINCODE_PATTERN = /^[1-9]\d{5}$/;

export function PincodeChecker() {
  const inputId = useId();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pincode, setPincode] = useState("");
  const [state, setState] = useState<{ kind: "idle" | "error" | "preview"; message: string }>({
    kind: "idle",
    message: "Enter a 6-digit Indian PIN code to check delivery availability once shipping is connected.",
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = pincode.trim();
    if (!PINCODE_PATTERN.test(trimmed)) {
      setState({
        kind: "error",
        message: "Enter a valid 6-digit PIN code (for example, 560001).",
      });
      inputRef.current?.focus();
      return;
    }

    setState({
      kind: "preview",
      message: `Preview mode for PIN ${trimmed}: live courier serviceability and dispatch estimates will activate when Shipmozo integration is connected.`,
    });
  }

  return (
    <form className="pincode-form" noValidate onSubmit={handleSubmit}>
      <label htmlFor={inputId}>Check delivery PIN code (preview)</label>
      <div className="pincode-fields">
        <input
          ref={inputRef}
          id={inputId}
          name="pincode"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder="560001…"
          value={pincode}
          aria-invalid={state.kind === "error" || undefined}
          aria-describedby={feedbackId}
          onChange={(event) => {
            const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, 6);
            setPincode(digitsOnly);
            if (state.kind !== "idle") {
              setState({
                kind: "idle",
                message: "Enter a 6-digit Indian PIN code to check delivery availability once shipping is connected.",
              });
            }
          }}
        />
        <button type="submit" className="button button-secondary">
          Check PIN
        </button>
      </div>
      <p
        id={feedbackId}
        className={state.kind === "error" ? "small-copy newsletter-error" : "small-copy"}
        role={state.kind === "error" ? "alert" : "status"}
        aria-live="polite"
      >
        {state.message}
      </p>
    </form>
  );
}
