import { defineWidgetConfig } from "@medusajs/admin-sdk";
import type { AdminProduct, DetailWidgetProps } from "@medusajs/framework/types";
import { Button, Container, Heading, Input, Label, Select, Text, Textarea } from "@medusajs/ui";
import { useEffect, useState } from "react";

type PlantProfileForm = {
  botanical_name: string;
  short_description: string;
  plant_height: string;
  pot_size: string;
  plant_stage: string;
  propagation_method: string;
  sunlight_level: "" | "bright-indirect" | "full-sun" | "partial-sun" | "low-to-bright";
  sunlight_label: string;
  watering: string;
  soil: string;
  fertiliser: string;
  flowering_season: string;
  fruiting_season: string;
  difficulty: "" | "beginner" | "moderate";
  environment: "" | "indoor" | "outdoor" | "balcony" | "indoor-outdoor" | "universal";
  care_guide_slug: string;
  plant_types_csv: string;
  suitable_for_csv: string;
  care_recommendations_lines: string;
  compare_at_price: string;
  featured: boolean;
  bestseller: boolean;
  is_demo: boolean;
};

const EMPTY_FORM: PlantProfileForm = {
  botanical_name: "",
  short_description: "",
  plant_height: "",
  pot_size: "",
  plant_stage: "",
  propagation_method: "",
  sunlight_level: "",
  sunlight_label: "",
  watering: "",
  soil: "",
  fertiliser: "",
  flowering_season: "",
  fruiting_season: "",
  difficulty: "",
  environment: "",
  care_guide_slug: "",
  plant_types_csv: "",
  suitable_for_csv: "",
  care_recommendations_lines: "",
  compare_at_price: "",
  featured: false,
  bestseller: false,
  is_demo: true,
};

const ProductPlantProfileWidget = ({ data }: DetailWidgetProps<AdminProduct>) => {
  const [form, setForm] = useState<PlantProfileForm>(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    let active = true;
    async function loadProfile() {
      setLoading(true);
      try {
        const res = await fetch(`/admin/products/${data.id}/plant-profile`, {
          credentials: "include",
        });
        if (!res.ok) return;
        const json = (await res.json()) as {
          plant_care_profile?: Record<string, unknown> | null;
        };
        const p = json.plant_care_profile;
        if (active && p) {
          setForm({
            botanical_name: String(p.botanical_name ?? ""),
            short_description: String(p.short_description ?? ""),
            plant_height: String(p.plant_height ?? ""),
            pot_size: String(p.pot_size ?? ""),
            plant_stage: String(p.plant_stage ?? ""),
            propagation_method: String(p.propagation_method ?? ""),
            sunlight_level: (p.sunlight_level as PlantProfileForm["sunlight_level"]) ?? "",
            sunlight_label: String(p.sunlight_label ?? ""),
            watering: String(p.watering ?? ""),
            soil: String(p.soil ?? ""),
            fertiliser: String(p.fertiliser ?? ""),
            flowering_season: String(p.flowering_season ?? ""),
            fruiting_season: String(p.fruiting_season ?? ""),
            difficulty: (p.difficulty as PlantProfileForm["difficulty"]) ?? "",
            environment: (p.environment as PlantProfileForm["environment"]) ?? "",
            care_guide_slug: String(p.care_guide_slug ?? ""),
            plant_types_csv: Array.isArray(p.plant_types) ? p.plant_types.join(", ") : "",
            suitable_for_csv: Array.isArray(p.suitable_for) ? p.suitable_for.join(", ") : "",
            care_recommendations_lines: Array.isArray(p.care_recommendations)
              ? p.care_recommendations.join("\n")
              : "",
            compare_at_price:
              p.compare_at_price !== null && p.compare_at_price !== undefined
                ? String(p.compare_at_price)
                : "",
            featured: Boolean(p.featured),
            bestseller: Boolean(p.bestseller),
            is_demo: p.is_demo === undefined ? true : Boolean(p.is_demo),
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadProfile();
    return () => {
      active = false;
    };
  }, [data.id]);

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setStatus("");
    try {
      const payload = {
        botanical_name: form.botanical_name.trim() || null,
        short_description: form.short_description.trim() || null,
        plant_height: form.plant_height.trim() || null,
        pot_size: form.pot_size.trim() || null,
        plant_stage: form.plant_stage.trim() || null,
        propagation_method: form.propagation_method.trim() || null,
        sunlight_level: form.sunlight_level || null,
        sunlight_label: form.sunlight_label.trim() || null,
        watering: form.watering.trim() || null,
        soil: form.soil.trim() || null,
        fertiliser: form.fertiliser.trim() || null,
        flowering_season: form.flowering_season.trim() || null,
        fruiting_season: form.fruiting_season.trim() || null,
        difficulty: form.difficulty || null,
        environment: form.environment || null,
        care_guide_slug: form.care_guide_slug.trim() || null,
        plant_types: form.plant_types_csv
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        suitable_for: form.suitable_for_csv
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        care_recommendations: form.care_recommendations_lines
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        compare_at_price: form.compare_at_price.trim()
          ? Number(form.compare_at_price.trim())
          : null,
        featured: form.featured,
        bestseller: form.bestseller,
        is_demo: form.is_demo,
      };

      const res = await fetch(`/admin/products/${data.id}/plant-profile`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = (await res.json()) as { message?: string };
        setStatus(err.message ?? "Failed to update plant profile.");
        return;
      }
      setStatus("Saved plant & care profile.");
    } catch {
      setStatus("Request error while saving plant profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <Heading level="h2">Nursery Plant &amp; Care Profile</Heading>
          <Text size="small" className="text-ui-fg-subtle">
            Structured botanical attributes stored in PlantCareModule and linked to {data.title}.
          </Text>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid gap-4 px-6 py-4">
        {loading ? (
          <Text size="small">Loading plant profile…</Text>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="grid gap-1">
                <Label htmlFor="plant-botanical">Botanical name</Label>
                <Input
                  id="plant-botanical"
                  value={form.botanical_name}
                  onChange={(e) => setForm({ ...form, botanical_name: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-short-desc">Short card description</Label>
                <Input
                  id="plant-short-desc"
                  value={form.short_description}
                  onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-height">Plant height</Label>
                <Input
                  id="plant-height"
                  value={form.plant_height}
                  onChange={(e) => setForm({ ...form, plant_height: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-pot-size">Pot size</Label>
                <Input
                  id="plant-pot-size"
                  value={form.pot_size}
                  onChange={(e) => setForm({ ...form, pot_size: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-stage">Plant stage</Label>
                <Input
                  id="plant-stage"
                  value={form.plant_stage}
                  onChange={(e) => setForm({ ...form, plant_stage: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-propagation">Propagation method</Label>
                <Input
                  id="plant-propagation"
                  value={form.propagation_method}
                  onChange={(e) => setForm({ ...form, propagation_method: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label>Sunlight level</Label>
                <Select
                  value={form.sunlight_level}
                  onValueChange={(value) =>
                    setForm({
                      ...form,
                      sunlight_level: value as PlantProfileForm["sunlight_level"],
                    })
                  }
                >
                  <Select.Trigger>
                    <Select.Value placeholder="Select sunlight…" />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="bright-indirect">Bright, indirect light</Select.Item>
                    <Select.Item value="full-sun">Full sun</Select.Item>
                    <Select.Item value="partial-sun">Partial sun</Select.Item>
                    <Select.Item value="low-to-bright">Low to bright indirect light</Select.Item>
                  </Select.Content>
                </Select>
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-sun-label">Sunlight notes</Label>
                <Input
                  id="plant-sun-label"
                  value={form.sunlight_label}
                  onChange={(e) => setForm({ ...form, sunlight_label: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label>Difficulty level</Label>
                <Select
                  value={form.difficulty}
                  onValueChange={(value) =>
                    setForm({ ...form, difficulty: value as PlantProfileForm["difficulty"] })
                  }
                >
                  <Select.Trigger>
                    <Select.Value placeholder="Select difficulty…" />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="beginner">Beginner</Select.Item>
                    <Select.Item value="moderate">Moderate</Select.Item>
                  </Select.Content>
                </Select>
              </div>
              <div className="grid gap-1">
                <Label>Growing environment</Label>
                <Select
                  value={form.environment}
                  onValueChange={(value) =>
                    setForm({ ...form, environment: value as PlantProfileForm["environment"] })
                  }
                >
                  <Select.Trigger>
                    <Select.Value placeholder="Select environment…" />
                  </Select.Trigger>
                  <Select.Content>
                    <Select.Item value="indoor">Indoor</Select.Item>
                    <Select.Item value="outdoor">Outdoor</Select.Item>
                    <Select.Item value="balcony">Balcony</Select.Item>
                    <Select.Item value="indoor-outdoor">Indoor / Outdoor</Select.Item>
                    <Select.Item value="universal">Planter / Universal</Select.Item>
                  </Select.Content>
                </Select>
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-watering">Watering guidance</Label>
                <Input
                  id="plant-watering"
                  value={form.watering}
                  onChange={(e) => setForm({ ...form, watering: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-soil">Soil information</Label>
                <Input
                  id="plant-soil"
                  value={form.soil}
                  onChange={(e) => setForm({ ...form, soil: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-flowering">Flowering season</Label>
                <Input
                  id="plant-flowering"
                  value={form.flowering_season}
                  onChange={(e) => setForm({ ...form, flowering_season: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-fruiting">Fruiting season</Label>
                <Input
                  id="plant-fruiting"
                  value={form.fruiting_season}
                  onChange={(e) => setForm({ ...form, fruiting_season: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-care-guide">Care guide reference slug</Label>
                <Input
                  id="plant-care-guide"
                  value={form.care_guide_slug}
                  onChange={(e) => setForm({ ...form, care_guide_slug: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-mrp">Compare-at MRP (INR)</Label>
                <Input
                  id="plant-mrp"
                  type="number"
                  value={form.compare_at_price}
                  onChange={(e) => setForm({ ...form, compare_at_price: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-types">Plant types (comma-separated)</Label>
                <Input
                  id="plant-types"
                  value={form.plant_types_csv}
                  onChange={(e) => setForm({ ...form, plant_types_csv: e.target.value })}
                />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="plant-suitable">Suitable for tags (comma-separated)</Label>
                <Input
                  id="plant-suitable"
                  value={form.suitable_for_csv}
                  onChange={(e) => setForm({ ...form, suitable_for_csv: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="plant-tips">Care tips (one per line)</Label>
              <Textarea
                id="plant-tips"
                rows={3}
                value={form.care_recommendations_lines}
                onChange={(e) => setForm({ ...form, care_recommendations_lines: e.target.value })}
              />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                <span>Featured</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.bestseller}
                  onChange={(e) => setForm({ ...form, bestseller: e.target.checked })}
                />
                <span>Best Seller</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_demo}
                  onChange={(e) => setForm({ ...form, is_demo: e.target.checked })}
                />
                <span>Demo fixture (pending owner verification)</span>
              </label>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <Button type="submit" isLoading={saving}>
                Save Plant Profile
              </Button>
              {status && <Text size="small">{status}</Text>}
            </div>
          </>
        )}
      </form>
    </Container>
  );
};

export const config = defineWidgetConfig({
  zone: "product.details",
});

export default ProductPlantProfileWidget;
