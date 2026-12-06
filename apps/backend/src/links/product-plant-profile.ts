import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import PlantCareModule from "../modules/plant-care";

export default defineLink(
  ProductModule.linkable.product,
  PlantCareModule.linkable.plantCareProfile,
);
