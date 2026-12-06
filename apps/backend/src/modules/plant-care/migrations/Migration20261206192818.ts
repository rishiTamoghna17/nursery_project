import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261206192818 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "plant_care_profile" ("id" text not null, "botanical_name" text null, "short_description" text null, "plant_height" text null, "pot_size" text null, "plant_stage" text null, "propagation_method" text null, "sunlight_level" text check ("sunlight_level" in ('bright-indirect', 'full-sun', 'partial-sun', 'low-to-bright')) null, "sunlight_label" text null, "watering" text null, "soil" text null, "fertiliser" text null, "flowering_season" text null, "fruiting_season" text null, "difficulty" text check ("difficulty" in ('beginner', 'moderate')) null, "environment" text check ("environment" in ('indoor', 'outdoor', 'balcony', 'indoor-outdoor', 'universal')) null, "care_guide_slug" text null, "care_recommendations" text[] not null default '{}', "plant_types" text[] not null default '{}', "suitable_for" text[] not null default '{}', "compare_at_price" integer null, "featured" boolean not null default false, "bestseller" boolean not null default false, "is_demo" boolean not null default true, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "plant_care_profile_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_plant_care_profile_deleted_at" ON "plant_care_profile" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "plant_care_profile" cascade;`);
  }

}
