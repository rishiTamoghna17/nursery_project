import { Module } from "@medusajs/framework/utils";
import PlantCareModuleService from "./service";

export const PLANT_CARE_MODULE = "plantCareModuleService";

export default Module(PLANT_CARE_MODULE, {
  service: PlantCareModuleService,
});
