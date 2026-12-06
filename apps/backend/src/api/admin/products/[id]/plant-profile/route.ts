import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http";
import { ContainerRegistrationKeys } from "@medusajs/framework/utils";
import { PlantCareProfileInputSchema } from "../../../../../lib/plant-care-validation";
import { upsertPlantCareProfileWorkflow } from "../../../../../workflows/upsert-plant-profile";

export async function GET(req: MedusaRequest, res: MedusaResponse): Promise<void> {
  const { id } = req.params;
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY);

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "title", "handle", "plant_care_profile.*"],
    filters: { id },
  });

  if (!products.length) {
    res.status(404).json({ message: `Product "${id}" was not found.` });
    return;
  }

  res.status(200).json({
    product_id: products[0].id,
    plant_care_profile: products[0].plant_care_profile ?? null,
  });
}

export async function PUT(req: MedusaRequest, res: MedusaResponse): Promise<void> {
  const { id } = req.params;
  const parsed = PlantCareProfileInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      message: "Invalid plant care profile payload.",
      errors: parsed.error.flatten(),
    });
    return;
  }

  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY);
  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id"],
    filters: { id },
  });

  if (!products.length) {
    res.status(404).json({ message: `Product "${id}" was not found.` });
    return;
  }

  const { result: profile } = await upsertPlantCareProfileWorkflow(req.scope).run({
    input: {
      product_id: id,
      data: parsed.data,
    },
  });

  res.status(200).json({
    product_id: id,
    plant_care_profile: profile,
  });
}
