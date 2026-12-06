import { MedusaService } from "@medusajs/framework/utils";
import { PlantCareProfile } from "./models/plant-care-profile";

class PlantCareModuleService extends MedusaService({
  PlantCareProfile,
}) {}

export default PlantCareModuleService;
