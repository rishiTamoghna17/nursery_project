import { z } from "@medusajs/framework/zod";

export const PlantCareProfileInputSchema = z.object({
  botanical_name: z.string().trim().max(180).nullable().optional(),
  short_description: z.string().trim().max(320).nullable().optional(),
  plant_height: z.string().trim().max(180).nullable().optional(),
  pot_size: z.string().trim().max(180).nullable().optional(),
  plant_stage: z.string().trim().max(180).nullable().optional(),
  propagation_method: z.string().trim().max(180).nullable().optional(),
  sunlight_level: z
    .enum(["bright-indirect", "full-sun", "partial-sun", "low-to-bright"])
    .nullable()
    .optional(),
  sunlight_label: z.string().trim().max(180).nullable().optional(),
  watering: z.string().trim().max(500).nullable().optional(),
  soil: z.string().trim().max(500).nullable().optional(),
  fertiliser: z.string().trim().max(500).nullable().optional(),
  flowering_season: z.string().trim().max(180).nullable().optional(),
  fruiting_season: z.string().trim().max(180).nullable().optional(),
  difficulty: z.enum(["beginner", "moderate"]).nullable().optional(),
  environment: z
    .enum(["indoor", "outdoor", "balcony", "indoor-outdoor", "universal"])
    .nullable()
    .optional(),
  care_guide_slug: z.string().trim().max(120).nullable().optional(),
  care_recommendations: z.array(z.string().trim().min(1).max(320)).optional(),
  plant_types: z
    .array(z.enum(["foliage", "flowering", "fruiting", "trailing", "planter"]))
    .optional(),
  suitable_for: z
    .array(z.enum(["beginner-friendly", "pet-friendly", "balcony-friendly"]))
    .optional(),
  compare_at_price: z.number().nonnegative().nullable().optional(),
  featured: z.boolean().optional(),
  bestseller: z.boolean().optional(),
  is_demo: z.boolean().optional(),
});

export type PlantCareProfileInput = z.infer<typeof PlantCareProfileInputSchema>;
