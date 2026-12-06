"use client";

import Link from "next/link";
import { useState } from "react";
import { usePreviewCart } from "@/components/preview-cart";

type AuthMode = "login" | "register";

export function AccountClient() {
  const { totalItems, savedIds } = usePreviewCart();
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [authNotice, setAuthNotice] = useState("");

  function handleAuthPreviewSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthNotice(
      authMode === "login"
        ? "Sign-in is not active yet because Medusa customer accounts are not connected. No email or password was transmitted."
        : "Registration is not active yet because Medusa customer accounts are not connected. No account was created.",
    );
  }

  return (
    <div className="account-layout">
      <div className="prototype-banner" role="note">
        <strong>Account Preview Notice:</strong> Customer authentication, saved address books, and order history are
        non-functional layout previews until Medusa customer accounts and order endpoints are integrated.
      </div>

      <div className="account-grid">
        <section className="account-card" aria-labelledby="account-auth-title">
          <div className="account-card-head">
            <h2 id="account-auth-title">Sign In or Create Account</h2>
            <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
              <button
                type="button"
                role="tab"
                aria-selected={authMode === "login"}
                className={authMode === "login" ? "auth-tab auth-tab-active" : "auth-tab"}
                onClick={() => {
                  setAuthMode("login");
                  setAuthNotice("");
                }}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMode === "register"}
                className={authMode === "register" ? "auth-tab auth-tab-active" : "auth-tab"}
                onClick={() => {
                  setAuthMode("register");
                  setAuthNotice("");
                }}
              >
                Register
              </button>
            </div>
          </div>

          <form className="account-auth-form" noValidate onSubmit={handleAuthPreviewSubmit}>
            {authMode === "register" && (
              <div className="form-field">
                <label htmlFor="account-name">Full name (preview)</label>
                <input id="account-name" name="name" type="text" autoComplete="name" placeholder="Your name…" />
              </div>
            )}
            <div className="form-field">
              <label htmlFor="account-email">Email address (preview)</label>
              <input
                id="account-email"
                name="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                placeholder="you@example.com…"
              />
            </div>
            <div className="form-field">
              <label htmlFor="account-password">Password (preview)</label>
              <input
                id="account-password"
                name="password"
                type="password"
                autoComplete="off"
                placeholder="Disabled until launch…"
              />
            </div>
            <button type="submit" className="button button-secondary">
              {authMode === "login" ? "Preview Sign In (Disabled)" : "Preview Registration (Disabled)"}
            </button>
            {authNotice && (
              <p className="small-copy newsletter-error" role="status" aria-live="polite">
                {authNotice}
              </p>
            )}
          </form>
        </section>

        <section className="account-card" aria-labelledby="account-profile-title">
          <h2 id="account-profile-title">Profile Layout</h2>
          <p className="small-copy">
            Signed-in customers will view and update their contact details and optional plant-care reminder preferences
            here.
          </p>
          <dl className="pdp-specs">
            <div className="pdp-spec-row">
              <dt>Status</dt>
              <dd>Not signed in (preview)</dd>
            </div>
            <div className="pdp-spec-row">
              <dt>Browser demo bag</dt>
              <dd>
                <Link href="/cart" className="inline-link">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </Link>
              </dd>
            </div>
            <div className="pdp-spec-row">
              <dt>Browser wishlist</dt>
              <dd>
                <Link href="/wishlist" className="inline-link">
                  {savedIds.length} saved
                </Link>
              </dd>
            </div>
          </dl>
        </section>

        <section className="account-card" aria-labelledby="account-address-title">
          <h2 id="account-address-title">Address Book Layout</h2>
          <p className="small-copy">
            No saved delivery addresses in this preview. Verified delivery addresses saved during live checkout will
            appear here for repeat orders.
          </p>
          <Link href="/checkout" className="text-link">
            Preview Checkout Address Form
          </Link>
        </section>

        <section className="account-card" aria-labelledby="account-orders-title">
          <h2 id="account-orders-title">Order History Layout</h2>
          <p className="small-copy">
            No orders placed in this storefront preview. Once Medusa and Shipmozo are integrated, past orders,
            shipment tracking, and QR care links will appear here.
          </p>
          <Link href="/collections/all" className="text-link">
            Browse Demo Catalogue
          </Link>
        </section>
      </div>
    </div>
  );
}
