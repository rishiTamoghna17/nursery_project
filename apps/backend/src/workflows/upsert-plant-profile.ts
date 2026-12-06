import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import { createStep, createWorkflow, StepResponse, WorkflowResponse } from "@medusajs/framework/workflows-sdk";
import type { PlantCareProfileInput } from "../lib/plant-care-validation";
import { PLANT_CARE_MODULE } from "../modules/plant-care";
import type PlantCareModuleService from "../modules/plant-care/service";

type UpsertPlantCareInput = {
  product_id: string;
  data: PlantCareProfileInput;
};

type CompensationState = {
  mode: "created" | "updated";
  profileId: string;
  productId: string;
  previousData?: Record<string, unknown>;
};

const upsertPlantCareProfileStep = createStep(
  "upsert-plant-care-profile",
  async (input: UpsertPlantCareInput, { container }) => {
    const query = container.resolve(ContainerRegistrationKeys.QUERY);
    const link = container.resolve(ContainerRegistrationKeys.LINK);
    const plantCareService = container.resolve<PlantCareModuleService>(PLANT_CARE_MODULE);

    const { data: products } = await query.graph({
      entity: "product",
      fields: ["id", "plant_care_profile.*"],
      filters: { id: input.product_id },
    });

    const existing = (
      products[0] as { plant_care_profile?: ({ id?: string } & Record<string, unknown>) | null } | undefined
    )?.plant_care_profile;

    if (existing?.id) {
      const updated = await plantCareService.updatePlantCareProfiles({
        id: existing.id,
        ...input.data,
      });
      const state: CompensationState = {
        mode: "updated",
        profileId: existing.id,
        productId: input.product_id,
        previousData: existing,
      };
      return new StepResponse(updated, state);
    }

    const created = await plantCareService.createPlantCareProfiles(input.data);
    await link.create({
      [Modules.PRODUCT]: { product_id: input.product_id },
      [PLANT_CARE_MODULE]: { plant_care_profile_id: created.id },
    });
    const state: CompensationState = {
      mode: "created",
      profileId: created.id,
      productId: input.product_id,
    };
    return new StepResponse(created, state);
  },
  async (state: CompensationState | undefined, { container }) => {
    if (!state) return;
    const link = container.resolve(ContainerRegistrationKeys.LINK);
    const plantCareService = container.resolve<PlantCareModuleService>(PLANT_CARE_MODULE);

    if (state.mode === "created") {
      await link.dismiss({
        [Modules.PRODUCT]: { product_id: state.productId },
        [PLANT_CARE_MODULE]: { plant_care_profile_id: state.profileId },
      });
      await plantCareService.deletePlantCareProfiles(state.profileId);
    } else if (state.previousData) {
      await plantCareService.updatePlantCareProfiles({
        id: state.profileId,
        ...(state.previousData as PlantCareProfileInput),
      });
    }
  },
);

export const upsertPlantCareProfileWorkflow = createWorkflow(
  "upsert-plant-care-profile",
  (input: UpsertPlantCareInput) => {
    const profile = upsertPlantCareProfileStep(input);
    return new WorkflowResponse(profile);
  },
);
