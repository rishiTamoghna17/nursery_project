import {
  allowFields,
  configureStoreSearch,
  defineMiddlewares,
} from "@medusajs/framework/http";
import { PlantCareProfileInputSchema } from "../lib/plant-care-validation";

const allowPlantCareFields = allowFields("plant_care_profile", "plant_care_profile.*");

export default defineMiddlewares({
  routes: [
    // Omit `method` so RoutesSorter schedules allowFields in the global bucket before
    // @medusajs/medusa's validateAndTransformQuery runs on Store product queries.
    // Admin /admin/products routes leave queryConfig.allowed unset (all fields allowed),
    // so applying allowFields there would restrict the allowlist to only plant_care_profile.
    {
      matcher: "/store/products",
      middlewares: [allowPlantCareFields],
    },
    {
      matcher: "/store/products/:id",
      middlewares: [allowPlantCareFields],
    },
    {
      method: ["POST"],
      matcher: "/admin/products",
      additionalDataValidator: {
        plant_care_profile: PlantCareProfileInputSchema.optional(),
      },
    },
    {
      method: ["POST"],
      matcher: "/admin/products/:id",
      additionalDataValidator: {
        plant_care_profile: PlantCareProfileInputSchema.optional(),
      },
    },
    {
      method: ["POST"],
      matcher: "/store/search",
      middlewares: [
        configureStoreSearch({
          allowed_indexes: {
            product: true,
          },
        }),
      ],
    },
  ],
});
