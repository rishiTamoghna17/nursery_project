import Medusa, { FetchError } from "@medusajs/js-sdk";

export type MedusaClientConfig = Readonly<{
  backendUrl: string;
  publishableKey: string;
  timeoutMs: number;
}>;

export class MedusaConfigError extends Error {
  readonly missingVars: readonly string[];

  constructor(missingVars: readonly string[], message?: string) {
    super(
      message ??
        `Medusa Store API is not configured. Missing environment variables: ${missingVars.join(", ")}.`,
    );
    this.name = "MedusaConfigError";
    this.missingVars = missingVars;
  }
}

export class MedusaUnavailableError extends Error {
  readonly causeError?: unknown;

  constructor(message: string, causeError?: unknown) {
    super(message);
    this.name = "MedusaUnavailableError";
    this.causeError = causeError;
  }
}

export class MedusaApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "MedusaApiError";
    this.status = status;
  }
}

export function shouldUseDemoFallback(): boolean {
  return process.env.NODE_ENV !== "production" && process.env.CATALOGUE_DEMO_FALLBACK === "true";
}

export function readMedusaConfigFromEnv(): MedusaClientConfig {
  const backendUrl = process.env.MEDUSA_BACKEND_URL?.trim();
  const publishableKey = process.env.MEDUSA_PUBLISHABLE_KEY?.trim();
  const timeoutRaw = Number.parseInt(process.env.MEDUSA_TIMEOUT_MS ?? "5000", 10);
  const timeoutMs = Number.isFinite(timeoutRaw) && timeoutRaw > 0 ? timeoutRaw : 5000;

  const missing: string[] = [];
  if (!backendUrl) missing.push("MEDUSA_BACKEND_URL");
  if (!publishableKey) missing.push("MEDUSA_PUBLISHABLE_KEY");

  if (missing.length > 0) {
    throw new MedusaConfigError(missing);
  }

  return {
    backendUrl: backendUrl!.replace(/\/+$/, ""),
    publishableKey: publishableKey!,
    timeoutMs,
  };
}

export interface MedusaStoreClient {
  fetchStore<T>(
    path: string,
    query?: Record<string, string | number | boolean | string[] | undefined>,
  ): Promise<T>;
  getIndiaRegionId(): Promise<string | undefined>;
}

export function createMedusaStoreClient(config: MedusaClientConfig): MedusaStoreClient {
  const sdk = new Medusa({
    baseUrl: config.backendUrl,
    publishableKey: config.publishableKey,
    auth: {
      type: "jwt",
      jwtTokenStorageMethod: "nostore",
    },
  });

  let cachedRegionId: string | undefined | null = null;

  async function fetchStore<T>(
    path: string,
    query?: Record<string, string | number | boolean | string[] | undefined>,
  ): Promise<T> {
    try {
      const cleanQuery: Record<string, string | number | boolean | string[]> = {};
      if (query) {
        for (const [k, v] of Object.entries(query)) {
          if (v !== undefined) {
            cleanQuery[k] = v;
          }
        }
      }

      return await sdk.client.fetch<T>(path, {
        method: "GET",
        query: cleanQuery,
        cache: "no-store",
        signal: AbortSignal.timeout(config.timeoutMs),
      });
    } catch (error) {
      if (error instanceof FetchError) {
        const status = error.status ?? 500;
        if (status >= 500) {
          throw new MedusaUnavailableError(
            `Medusa Store API returned ${status}: ${error.message}`,
            error,
          );
        }
        throw new MedusaApiError(status, error.message);
      }

      if (error instanceof DOMException && (error.name === "TimeoutError" || error.name === "AbortError")) {
        throw new MedusaUnavailableError(
          `Medusa Store API request timed out after ${config.timeoutMs}ms.`,
          error,
        );
      }

      throw new MedusaUnavailableError(
        `Unable to connect to Medusa Store API at ${config.backendUrl}.`,
        error,
      );
    }
  }

  async function getIndiaRegionId(): Promise<string | undefined> {
    if (cachedRegionId !== null) {
      return cachedRegionId ?? undefined;
    }

    const res = await fetchStore<{
      regions?: Array<{ id: string; currency_code?: string; name?: string }>;
    }>("/store/regions", { limit: 20 });

    const inrRegion =
      res.regions?.find((region) => region.currency_code?.toLowerCase() === "inr") ??
      res.regions?.[0];
    cachedRegionId = inrRegion?.id;
    return cachedRegionId ?? undefined;
  }

  return {
    fetchStore,
    getIndiaRegionId,
  };
}
