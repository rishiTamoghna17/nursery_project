"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { BotanicalPhoto } from "@/components/photo";
import { usePreviewCart } from "@/components/preview-cart";
import { formatPrice, productHref } from "@/lib/home-content";

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

type PaymentMethod = "upi" | "card" | "other";

type FormValues = {
  fullName: string;
  email: string;
  mobile: string;
  house: string;
  street: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: PaymentMethod;
};

type FieldKey = keyof Omit<FormValues, "paymentMethod">;

const FIELD_LABELS: Record<FieldKey, string> = {
  fullName: "Full name",
  email: "Email address",
  mobile: "Mobile number",
  house: "House or building",
  street: "Street",
  locality: "Locality or neighbourhood",
  city: "City",
  state: "State",
  pincode: "Indian PIN code",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PIN_RE = /^[1-9]\d{5}$/;

function normalizeMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function validateField(field: FieldKey, values: FormValues): string | undefined {
  const value = values[field].trim();
  switch (field) {
    case "fullName":
      return value.length >= 2 ? undefined : "Enter your full name (at least 2 characters).";
    case "email":
      return EMAIL_RE.test(value) && !value.includes("..")
        ? undefined
        : "Enter a valid email address, such as name@example.com.";
    case "mobile": {
      const mobile = normalizeMobile(value);
      return /^[6-9]\d{9}$/.test(mobile)
        ? undefined
        : "Enter a valid 10-digit Indian mobile number starting with 6–9.";
    }
    case "house":
      return value ? undefined : "Enter your house, flat, or building name.";
    case "street":
      return value ? undefined : "Enter your street or road name.";
    case "locality":
      return value ? undefined : "Enter your locality or area.";
    case "city":
      return value ? undefined : "Enter your city or town.";
    case "state":
      return value ? undefined : "Select your state or union territory.";
    case "pincode":
      return PIN_RE.test(value)
        ? undefined
        : "Enter a valid 6-digit Indian PIN code (for example, 560001).";
  }
}

export function CheckoutClient() {
  const {
    products,
    hydrated,
    quantities,
    totalItems,
    sellingSubtotal,
    mrpSubtotal,
    discountTotal,
  } = usePreviewCart();

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    mobile: "",
    house: "",
    street: "",
    locality: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "upi",
  });

  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [validatedPreview, setValidatedPreview] = useState<FormValues | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const previewResultRef = useRef<HTMLDivElement>(null);

  const items = products.filter((plant) => (quantities[plant.id] ?? 0) > 0);

  function setField<K extends keyof FormValues>(key: K, val: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: val }));
    setValidatedPreview(null);
    if (key in errors) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key as FieldKey];
        return copy;
      });
    }
  }

  function handleBlur(field: FieldKey) {
    const err = validateField(field, values);
    setErrors((prev) => {
      if (!err) {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      }
      return { ...prev, [field]: err };
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.keys(FIELD_LABELS) as FieldKey[];
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    for (const field of fields) {
      const err = validateField(field, values);
      if (err) nextErrors[field] = err;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setValidatedPreview(null);
      window.requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    setValidatedPreview({ ...values });
    window.requestAnimationFrame(() => previewResultRef.current?.focus());
  }

  if (!hydrated) {
    return (
      <div className="empty-state">
        <p className="small-copy">Loading demo bag for checkout preview…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your demo bag is empty</h2>
        <p>
          Add at least one demo plant or planter to your bag before previewing the checkout validation flow.
        </p>
        <div className="empty-actions">
          <Link href="/collections/all" className="button">
            Browse Demo Plants
          </Link>
          <Link href="/cart" className="text-link">
            Return to Demo Cart
          </Link>
        </div>
      </div>
    );
  }

  const errorEntries = (Object.keys(FIELD_LABELS) as FieldKey[])
    .filter((key) => Boolean(errors[key]))
    .map((key) => ({ key, message: errors[key]! }));

  return (
    <div className="checkout-layout">
      <div className="checkout-form-col">
        <div className="prototype-banner" role="note">
          <strong>Checkout Prototype Notice:</strong> Payments (Razorpay), shipping rates (Shipmozo), and order
          persistence (Medusa) are not connected yet. Submitting checks your address formatting locally without
          placing a real order or collecting card/UPI credentials.
        </div>

        {errorEntries.length > 0 && (
          <div
            ref={errorSummaryRef}
            className="error-summary"
            role="alert"
            tabIndex={-1}
            aria-labelledby="checkout-error-title"
          >
            <h2 id="checkout-error-title">Please fix {errorEntries.length} form {errorEntries.length === 1 ? "issue" : "issues"}</h2>
            <ul>
              {errorEntries.map((item) => (
                <li key={item.key}>
                  <a href={`#checkout-${item.key}`}>{item.message}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {validatedPreview && (
          <div
            ref={previewResultRef}
            className="prototype-validated-box"
            role="status"
            tabIndex={-1}
            aria-labelledby="prototype-validated-title"
          >
            <h2 id="prototype-validated-title">Prototype Checkout Validation Complete</h2>
            <p>
              Contact and delivery fields for <strong>{validatedPreview.fullName}</strong> (PIN{" "}
              <strong>{validatedPreview.pincode}</strong>, {validatedPreview.city}) passed local validation with
              preferred method{" "}
              <strong>
                {validatedPreview.paymentMethod === "upi"
                  ? "UPI (Razorpay at launch)"
                  : validatedPreview.paymentMethod === "card"
                    ? "Cards (Razorpay at launch)"
                    : "Other Razorpay methods at launch"}
              </strong>
              .
            </p>
            <p className="small-copy">
              <strong>No order was placed, no stock was reserved, and no payment was processed.</strong> Real order
              creation and payment capture will enable after Medusa and Razorpay integration.
            </p>
          </div>
        )}

        <form className="checkout-form" noValidate onSubmit={handleSubmit}>
          <fieldset className="checkout-fieldset">
            <legend>1. Customer Information</legend>
            <div className="form-grid">
              <div className="form-field form-field-full">
                <label htmlFor="checkout-fullName">Full name</label>
                <input
                  id="checkout-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  aria-invalid={Boolean(errors.fullName) || undefined}
                  aria-describedby={errors.fullName ? "err-fullName" : undefined}
                  onBlur={() => handleBlur("fullName")}
                  onChange={(e) => setField("fullName", e.target.value)}
                />
                {errors.fullName && (
                  <p id="err-fullName" className="field-error">{errors.fullName}</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-email">Email address</label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="you@example.com…"
                  value={values.email}
                  aria-invalid={Boolean(errors.email) || undefined}
                  aria-describedby={errors.email ? "err-email" : undefined}
                  onBlur={() => handleBlur("email")}
                  onChange={(e) => setField("email", e.target.value)}
                />
                {errors.email && (
                  <p id="err-email" className="field-error">{errors.email}</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-mobile">Mobile number (10 digits)</label>
                <input
                  id="checkout-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="9876543210…"
                  value={values.mobile}
                  aria-invalid={Boolean(errors.mobile) || undefined}
                  aria-describedby={errors.mobile ? "err-mobile" : undefined}
                  onBlur={() => handleBlur("mobile")}
                  onChange={(e) => setField("mobile", e.target.value)}
                />
                {errors.mobile && (
                  <p id="err-mobile" className="field-error">{errors.mobile}</p>
                )}
              </div>
            </div>
          </fieldset>

          <fieldset className="checkout-fieldset">
            <legend>2. Delivery Address</legend>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="checkout-house">House / flat / building</label>
                <input
                  id="checkout-house"
                  name="house"
                  type="text"
                  autoComplete="address-line1"
                  value={values.house}
                  aria-invalid={Boolean(errors.house) || undefined}
                  aria-describedby={errors.house ? "err-house" : undefined}
                  onBlur={() => handleBlur("house")}
                  onChange={(e) => setField("house", e.target.value)}
                />
                {errors.house && (
                  <p id="err-house" className="field-error">{errors.house}</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-street">Street / road</label>
                <input
                  id="checkout-street"
                  name="street"
                  type="text"
                  autoComplete="address-line2"
                  value={values.street}
                  aria-invalid={Boolean(errors.street) || undefined}
                  aria-describedby={errors.street ? "err-street" : undefined}
                  onBlur={() => handleBlur("street")}
                  onChange={(e) => setField("street", e.target.value)}
                />
                {errors.street && (
                  <p id="err-street" className="field-error">{errors.street}</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-locality">Locality / landmark</label>
                <input
                  id="checkout-locality"
                  name="locality"
                  type="text"
                  autoComplete="off"
                  value={values.locality}
                  aria-invalid={Boolean(errors.locality) || undefined}
                  aria-describedby={errors.locality ? "err-locality" : undefined}
                  onBlur={() => handleBlur("locality")}
                  onChange={(e) => setField("locality", e.target.value)}
                />
                {errors.locality && (
                  <p id="err-locality" className="field-error">{errors.locality}</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-city">City / town</label>
                <input
                  id="checkout-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  value={values.city}
                  aria-invalid={Boolean(errors.city) || undefined}
                  aria-describedby={errors.city ? "err-city" : undefined}
                  onBlur={() => handleBlur("city")}
                  onChange={(e) => setField("city", e.target.value)}
                />
                {errors.city && (
                  <p id="err-city" className="field-error">{errors.city}</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-state">State / Union Territory</label>
                <select
                  id="checkout-state"
                  name="state"
                  autoComplete="address-level1"
                  value={values.state}
                  aria-invalid={Boolean(errors.state) || undefined}
                  aria-describedby={errors.state ? "err-state" : undefined}
                  onBlur={() => handleBlur("state")}
                  onChange={(e) => setField("state", e.target.value)}
                >
                  <option value="">Select state…</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
                {errors.state && (
                  <p id="err-state" className="field-error">{errors.state}</p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="checkout-pincode">Indian PIN code</label>
                <input
                  id="checkout-pincode"
                  name="pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  placeholder="560001…"
                  value={values.pincode}
                  aria-invalid={Boolean(errors.pincode) || undefined}
                  aria-describedby={errors.pincode ? "err-pincode" : undefined}
                  onBlur={() => handleBlur("pincode")}
                  onChange={(e) =>
                    setField("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                />
                {errors.pincode && (
                  <p id="err-pincode" className="field-error">{errors.pincode}</p>
                )}
              </div>
            </div>
          </fieldset>

          <fieldset className="checkout-fieldset">
            <legend>3. Payment Method Preview (via Razorpay at launch)</legend>
            <p className="small-copy">
              Select a preferred method to preview the layout. No card numbers, UPI IDs, or sensitive payment credentials
              are collected here.
            </p>
            <div className="payment-options">
              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={values.paymentMethod === "upi"}
                  onChange={() => setField("paymentMethod", "upi")}
                />
                <span>
                  <strong>UPI</strong>
                  <span className="small-copy">QR &amp; UPI apps enabled via Razorpay at launch</span>
                </span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={values.paymentMethod === "card"}
                  onChange={() => setField("paymentMethod", "card")}
                />
                <span>
                  <strong>Credit &amp; Debit Cards</strong>
                  <span className="small-copy">Hosted securely by Razorpay Checkout at launch</span>
                </span>
              </label>

              <label className="payment-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="other"
                  checked={values.paymentMethod === "other"}
                  onChange={() => setField("paymentMethod", "other")}
                />
                <span>
                  <strong>Netbanking &amp; Other Razorpay Methods</strong>
                  <span className="small-copy">Available payment modes will be confirmed before launch</span>
                </span>
              </label>
            </div>
          </fieldset>

          <div className="checkout-submit-row">
            <button type="submit" className="button">
              Validate Prototype Checkout
            </button>
            <Link href="/cart" className="text-link">
              Back to Demo Cart
            </Link>
          </div>
        </form>
      </div>

      <aside className="cart-summary-card" aria-labelledby="checkout-summary-title">
        <h2 id="checkout-summary-title">Order Summary (Prototype)</h2>
        <ul className="checkout-items">
          {items.map((plant) => {
            const qty = quantities[plant.id];
            return (
              <li key={plant.id} className="checkout-item">
                <BotanicalPhoto
                  photo={plant.images[0]}
                  sizes="64px"
                  className="checkout-item-photo"
                />
                <div className="checkout-item-copy">
                  <Link href={productHref(plant.slug)} className="inline-link">
                    {plant.name}
                  </Link>
                  <p className="small-copy">
                    Qty {qty} × {formatPrice(plant.price)}
                  </p>
                </div>
                <strong className="checkout-item-price">
                  {formatPrice(plant.price * qty)}
                </strong>
              </li>
            );
          })}
        </ul>

        <dl className="summary-rows">
          {discountTotal > 0 && (
            <>
              <div className="summary-row">
                <dt>Demo MRP total</dt>
                <dd>{formatPrice(mrpSubtotal)}</dd>
              </div>
              <div className="summary-row summary-discount">
                <dt>Demo discount</dt>
                <dd>−{formatPrice(discountTotal)}</dd>
              </div>
            </>
          )}
          <div className="summary-row">
            <dt>Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})</dt>
            <dd>{formatPrice(sellingSubtotal)}</dd>
          </div>
          <div className="summary-row">
            <dt>Estimated delivery charge</dt>
            <dd>Pending Shipmozo rates</dd>
          </div>
          <div className="summary-row summary-total">
            <dt>Final illustrative total</dt>
            <dd>{formatPrice(sellingSubtotal)}</dd>
          </div>
        </dl>

        <p className="small-copy">
          Illustrative total uses demo prices before courier charges. Real payment and order confirmation are disabled
          until Razorpay and Medusa are integrated.
        </p>
      </aside>
    </div>
  );
}
