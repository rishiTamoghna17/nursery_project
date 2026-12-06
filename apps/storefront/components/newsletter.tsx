"use client";

import { useRef, useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Enter an email address to continue.";
  }
  if (trimmed.length > 254 || trimmed.includes("..") || !EMAIL_PATTERN.test(trimmed)) {
    return "Enter a valid email address, such as name@example.com.";
  }
  return null;
}

type Status =
  | { kind: "idle"; message: string }
  | { kind: "loading"; message: string }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const IDLE_MESSAGE = "Seasonal care notes and launch updates. Sign-ups will activate once a mailing service is connected.";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle", message: IDLE_MESSAGE });
  const inputRef = useRef<HTMLInputElement>(null);

  const isLoading = status.kind === "loading";
  const isError = status.kind === "error";
  const isSuccess = status.kind === "success";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;

    const validationError = validateEmail(email);
    if (validationError) {
      setStatus({ kind: "error", message: validationError });
      inputRef.current?.focus();
      return;
    }

    setStatus({ kind: "loading", message: "Checking mailing list service…" });

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (response.ok && data.ok) {
        setEmail("");
        setStatus({
          kind: "success",
          message: data.message ?? "You’re subscribed to Notes From the Nursery.",
        });
      } else {
        setStatus({
          kind: "error",
          message: data.error ?? "Mailing list sign-ups are unavailable right now. Your email was not saved.",
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: "Unable to connect to the mailing list service. Your email was not saved.",
      });
    }
  }

  return (
    <form className="newsletter-form" noValidate onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email">Email address</label>
      <div className="newsletter-fields">
        <input
          ref={inputRef}
          id="newsletter-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          value={email}
          aria-invalid={isError || undefined}
          aria-describedby="newsletter-feedback"
          placeholder="you@example.com…"
          onChange={(event) => {
            setEmail(event.target.value);
            if (status.kind !== "idle") {
              setStatus({ kind: "idle", message: IDLE_MESSAGE });
            }
          }}
        />
        <button className="button" type="submit" disabled={isLoading} aria-busy={isLoading || undefined}>
          {isLoading ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p
        id="newsletter-feedback"
        className={isError ? "small-copy newsletter-error" : isSuccess ? "small-copy newsletter-success" : "small-copy"}
        role={isError ? "alert" : "status"}
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
