// Usage: node scripts/optimize-models.mjs
// Reads models-raw/<slug>.glb, tags paint materials, writes public/models/<slug>.glb (Draco + WebP 1024px).
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, draco, prune, textureCompress } from "@gltf-transform/functions";
import draco3d from "draco3dgltf";
import { existsSync, mkdirSync, statSync } from "node:fs";
import sharp from "sharp";

// Material names (exact) that are the car body paint; CarScene recolors materials whose name contains "paint".
const PAINT = {
  "mazda-cx5-2022": ["Main"],
  "toyota-camry-2024": ["Paint_Color"],
  "honda-civic-2024": ["main_material"],
  "kia-carnival-2023": ["Carro_Pintura", "Carro_Pintura_1"],
  // ford-ranger-2023: dropped, see prisma/seed.ts
  "land-rover-evoque-2023": ["Car_Paint", "Car_Paint02"],
  "acura-nsx-2019": ["body"],
  "bmw-m3-2022": ["body"],
  "ford-f150-raptor-2021": ["body"],
  "lamborghini-revuelto-2024": ["Body"],
  "toyota-hilux-2026": ["Black_gloss_body"],
};
// Only render the slugs passed on the command line, if any (skip re-encoding unchanged models).
const only = new Set(process.argv.slice(2));

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  "draco3d.decoder": await draco3d.createDecoderModule(),
  "draco3d.encoder": await draco3d.createEncoderModule(),
});
mkdirSync("public/models", { recursive: true });

for (const [slug, paint] of Object.entries(PAINT)) {
  if (only.size && !only.has(slug)) continue;
  const src = `models-raw/${slug}.glb`;
  if (!existsSync(src)) { console.warn(`skip ${slug}: ${src} missing`); continue; }
  const doc = await io.read(src);
  let tagged = 0;
  for (const m of doc.getRoot().listMaterials()) {
    if (paint.includes(m.getName())) { m.setName(`${m.getName()}_paint`); m.setBaseColorFactor([1, 1, 1, 1]); tagged++; }
  }
  // No palette/simplify: keep material names and silhouette intact.
  await doc.transform(dedup(), prune(), textureCompress({ encoder: sharp, targetFormat: "webp", resize: [1024, 1024] }), draco());
  const out = `public/models/${slug}.glb`;
  await io.write(out, doc);
  console.log(`${slug}: ${(statSync(src).size / 1e6).toFixed(1)} MB -> ${(statSync(out).size / 1e6).toFixed(1)} MB, paint materials tagged: ${tagged}/${paint.length}`);
}
