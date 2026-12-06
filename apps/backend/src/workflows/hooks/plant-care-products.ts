import { createProductsWorkflow, updateProductsWorkflow } from "@medusajs/medusa/core-flows";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import { PlantCareProfileInputSchema } from "../../lib/plant-care-validation";
import { PLANT_CARE_MODULE } from "../../modules/plant-care";
import type PlantCareModuleService from "../../modules/plant-care/service";

async function upsertLinkedPlantProfile(
  container: { resolve: <T = unknown>(key: string) => T },
  productId: string,
  rawProfile: unknown,
) {
  const parsed = PlantCareProfileInputSchema.safeParse(rawProfile);
  if (!parsed.success) {
    return;
  }

  const query = container.resolve<{
    graph: (input: {
      entity: string;
      fields: string[];
      filters: Record<string, unknown>;
    }) => Promise<{ data: Array<{ id: string; plant_care_profile?: { id?: string } | null }> }>;
  }>(ContainerRegistrationKeys.QUERY);

  const link = container.resolve<{
    create: (def: Record<string, Record<string, string>>) => Promise<unknown>;
  }>(ContainerRegistrationKeys.LINK);

  const plantCareService = container.resolve<PlantCareModuleService>(PLANT_CARE_MODULE);

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "plant_care_profile.id"],
    filters: { id: productId },
  });

  const existingId = products[0]?.plant_care_profile?.id;
  if (existingId) {
    await plantCareService.updatePlantCareProfiles({
      id: existingId,
      ...parsed.data,
    });
  } else {
    const created = await plantCareService.createPlantCareProfiles(parsed.data);
    await link.create({
      [Modules.PRODUCT]: { product_id: productId },
      [PLANT_CARE_MODULE]: { plant_care_profile_id: created.id },
    });
  }
}

createProductsWorkflow.hooks.productsCreated(
  async ({ products, additional_data }, { container }) => {
    const payload = additional_data?.plant_care_profile;
    if (!payload) return;

    for (const product of products) {
      await upsertLinkedPlantProfile(container as never, product.id, payload);
    }
  },
);

updateProductsWorkflow.hooks.productsUpdated(
  async ({ products, additional_data }, { container }) => {
    const payload = additional_data?.plant_care_profile;
    if (!payload) return;

    for (const product of products) {
      await upsertLinkedPlantProfile(container as never, product.id, payload);
    }
  },
);
