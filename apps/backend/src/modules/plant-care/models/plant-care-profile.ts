import { model } from "@medusajs/framework/utils";

/**
 * Structured botanical and care attributes for nursery products.
 * Stored independently from core Medusa product tables and connected via defineLink.
 */
export const PlantCareProfile = model.define("plant_care_profile", {
  id: model.id().primaryKey(),
  botanical_name: model.text().nullable(),
  short_description: model.text().nullable(),
  plant_height: model.text().nullable(),
  pot_size: model.text().nullable(),
  plant_stage: model.text().nullable(),
  propagation_method: model.text().nullable(),
  sunlight_level: model
    .enum(["bright-indirect", "full-sun", "partial-sun", "low-to-bright"])
    .nullable(),
  sunlight_label: model.text().nullable(),
  watering: model.text().nullable(),
  soil: model.text().nullable(),
  fertiliser: model.text().nullable(),
  flowering_season: model.text().nullable(),
  fruiting_season: model.text().nullable(),
  difficulty: model.enum(["beginner", "moderate"]).nullable(),
  environment: model
    .enum(["indoor", "outdoor", "balcony", "indoor-outdoor", "universal"])
    .nullable(),
  care_guide_slug: model.text().nullable(),
  care_recommendations: model.array().default([]),
  plant_types: model.array().default([]),
  suitable_for: model.array().default([]),
  compare_at_price: model.number().nullable(),
  featured: model.boolean().default(false),
  bestseller: model.boolean().default(false),
  is_demo: model.boolean().default(true),
});
