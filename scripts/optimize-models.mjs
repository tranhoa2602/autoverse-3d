// Usage: node scripts/optimize-models.mjs [slug ...]
// For each models-raw/<slug>.glb (slug = prisma/data/cars.ts slug):
//   1. refuse it unless its embedded license allows commercial use and it shows no ripped-asset markers
//   2. tag body-paint materials ("…_paint") so CarScene can recolor them
//   3. write public/models/<slug>.glb (Draco + WebP 1024px) and the attribution to prisma/data/model-credits.json
// Then `npm run db:seed` attaches modelUrl + credit to the car with that slug.
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, draco, prune, textureCompress } from "@gltf-transform/functions";
import draco3d from "draco3dgltf";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import sharp from "sharp";

// Exact paint material names where auto-detection picks wrong or nothing.
const PAINT = {
  "mazda-cx5-2022": ["Main"],
  "toyota-camry-2024": ["Paint_Color"],
  "honda-civic-2024": ["main_material"],
  "kia-carnival-2023": ["Carro_Pintura", "Carro_Pintura_1"],
  "land-rover-evoque-2023": ["Car_Paint", "Car_Paint02"],
  "acura-nsx-2019": ["body"],
  "bmw-m3-2022": ["body"],
  "ford-f150-raptor-2021": ["body"],
  "lamborghini-revuelto-2024": ["Body"],
  "toyota-hilux-2026": ["Black_gloss_body"],
};
const PAINT_GUESS = /paint|pintura|lack|^body|body$|^main$/i;
const NOT_PAINT = /black|interior|glass|plastic|wheel|rim|caliper|chrom|trim|leather|fabric|tire|tyre|light|lamp|mirror|engine/i;
// Commercial use + modification allowed. NC (non-commercial) and ND (no derivatives — compressing is a change) are refused.
const LICENSE_OK = /^(CC0|CC-BY-4\.0|CC-BY-SA-4\.0)\b/i;
// Names left behind by models ripped from games or paid stores; a CC label on those is not trustworthy.
const RIP_MARKERS = /desirefx|forza|rewardrecycled|_lod[a-d]_|\btnr\d|gta|rockstar|hum3d|squir|turbosquid|cgtrader|assetto|gran.?turismo|real.?racing/i;

const CREDITS_FILE = "prisma/data/model-credits.json";
const credits = existsSync(CREDITS_FILE) ? JSON.parse(readFileSync(CREDITS_FILE, "utf8")) : {};
const slugs = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(PAINT);

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  "draco3d.decoder": await draco3d.createDecoderModule(),
  "draco3d.encoder": await draco3d.createEncoderModule(),
});
mkdirSync("public/models", { recursive: true });
let failed = 0;
const refuse = (slug, why) => { console.error(`✗ ${slug}: ${why}`); failed++; };

for (const slug of slugs) {
  const src = `models-raw/${slug}.glb`;
  if (!existsSync(src)) { refuse(slug, `thiếu ${src}`); continue; }
  const doc = await io.read(src);
  const root = doc.getRoot();

  const meta = root.getAsset().extras ?? {};
  const license = String(meta.license ?? "");
  if (!LICENSE_OK.test(license)) { refuse(slug, `giấy phép "${license || "không rõ"}" không cho dùng thương mại/sửa đổi`); continue; }
  const names = [...root.listNodes(), ...root.listMeshes(), ...root.listMaterials(), ...root.listTextures()].map((o) => o.getName());
  const rip = names.find((n) => RIP_MARKERS.test(n));
  if (rip) { refuse(slug, `nghi model lậu (tên "${rip.slice(0, 60)}")`); continue; }

  const paint = PAINT[slug];
  const tagged = [];
  for (const m of root.listMaterials()) {
    const n = m.getName();
    if (paint ? paint.includes(n) : PAINT_GUESS.test(n) && !NOT_PAINT.test(n)) {
      m.setName(`${n}_paint`); m.setBaseColorFactor([1, 1, 1, 1]); tagged.push(n);
    }
  }

  // No palette/simplify: keep material names and silhouette intact.
  await doc.transform(dedup(), prune(), textureCompress({ encoder: sharp, targetFormat: "webp", resize: [1024, 1024] }), draco());
  const out = `public/models/${slug}.glb`;
  await io.write(out, doc);

  const author = String(meta.author ?? "?").replace(/\s*\(.*$/, "");
  const source = String(meta.source ?? "").replace(/^https?:\/\//, "");
  credits[slug] = `“${meta.title ?? slug}” — ${author}, ${source}, ${license.split(" ")[0]} (đã nén tối ưu)`;
  const mb = (f) => (statSync(f).size / 1e6).toFixed(1);
  console.log(`✓ ${slug}: ${mb(src)} → ${mb(out)} MB, sơn: ${tagged.join(", ") || "KHÔNG TÌM THẤY — thêm tên vật liệu vào PAINT"}`);
}

writeFileSync(CREDITS_FILE, JSON.stringify(Object.fromEntries(Object.entries(credits).sort()), null, 2) + "\n");
if (failed) process.exitCode = 1;
