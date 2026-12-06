import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";

/**
 * Verifies Medusa HTTP readiness and live PostgreSQL connectivity without exposing credentials.
 */
export async function GET(req: MedusaRequest, res: MedusaResponse): Promise<void> {
  try {
    const query = req.scope.resolve(ContainerRegistrationKeys.QUERY);
    const { data: stores } = await query.graph({
      entity: "store",
      fields: ["id", "name"],
    });

    res.status(200).json({
      status: "ok",
      database: "connected",
      storeConfigured: stores.length > 0,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      status: "error",
      database: "disconnected",
      message: error instanceof Error ? error.message : "Database check failed",
    });
  }
}
