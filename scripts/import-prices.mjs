// Usage: node scripts/import-prices.mjs <price-table.md> > prisma/data/cars-vn.ts
// Turns the VnExpress V-CAR price table (markdown, columns: Hãng | Dòng xe | Phiên bản | Phân khúc | Động cơ | Giá niêm yết)
// into one CarSeed per model line: newest model year, top version price, version count + lowest price in the description.
// bodyType comes from the segment (MPV / Bán tải) or from the model-name lists below; fuel from the engine text.
// Transmission is not in the table: top versions are assumed AUTOMATIC. Colors are a neutral placeholder palette.
import { readFileSync } from "node:fs";
const txt = readFileSync(process.argv[2], "utf8");
const strip = (s) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "").trim();
const url = (s) => (s.match(/\]\((https:[^)]+)\)/) || [])[1];
// "1 tỷ 119 triệu" / "756 triệu" / "2 tỷ" -> VND
const money = (s) => {
  const t = (s.match(/([\d.,]+)\s*tỷ/) || [])[1];
  const m = (s.match(/([\d.,]+)\s*triệu/) || [])[1];
  if (!t && !m) return null;
  let ty = t ? +t.replace(",", ".") : 0;
  if (ty >= 1000) ty /= 1000; // source typo like "4710 tỷ" means 4,71 tỷ (4 tỷ 710 triệu)
  return Math.round(ty * 1e9 + (m ? +m.replace(",", ".") * 1e6 : 0));
};
const parsed = [];
for (const line of txt.split("\n")) {
  if (!line.startsWith("| [")) continue;
  const c = line.split("|").slice(1, -1);
  if (c.length < 6) continue;
  parsed.push({ brand: strip(c[0]), line: strip(c[1]), lineUrl: url(c[1]), version: strip(c[2]), segment: strip(c[3]), engine: strip(c[4]), price: money(c[5]), raw: strip(c[5]) });
}

const BRAND = { Mercedes: "Mercedes-Benz", Mini: "MINI" };
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const vnd = (n) => n >= 1e9 ? `${(n / 1e9).toLocaleString("vi-VN", { maximumFractionDigits: 3 })} tỷ` : `${Math.round(n / 1e6)} triệu`;

const SEDAN = new Set(["Seal","Han","Seal 5","Accord","Civic","City","Attrage","K3","K5","Quoris","Vios","Corolla Altis","Camry","Series 3","Series 5","Series 7","i7","i4","Virtus","A4","A5","A6","S6","A8L","A7","e-tron GT","Panamera","Taycan","408","Slavia","03+","C-Class","E-Class","S-Class","EQS","CLA","Elantra","Accent","S90","ES90","MG5","MG7","GT","Almera","H9","V60 Cross Country","ES"]);
const HATCH = new Set(["Dolphin","Hongguang Mini EV","Bingo","Macaron","Brio","Civic Type R","Yaris","Wigo","Morning","Golf","Golf R Performance","Polo","JCW","3 Door","5 Door","Swift","MG4 EV","Box","VF 2","Xiaoma 222"]);
const COUPE = new Set(["Z4 Roadster","Series 4","Series 8","MX-5","BR-Z","Cyberster","GranTurismo","GranCabrio Folgore","Continental","AMG SL","911","Emira"]);
function bodyType(base, r) {
  if (/^MPV/.test(r.segment) || base === "EC Van") return "MPV";
  if (/^Bán tải/.test(r.segment)) return "PICKUP";
  if (/\bSedan\b/i.test(r.version)) return "SEDAN";
  if (base === "Mazda2") return /Sport/.test(r.version) ? "HATCHBACK" : "SEDAN";
  if (base === "i10") return "HATCHBACK";
  if (SEDAN.has(base)) return "SEDAN";
  if (HATCH.has(base)) return "HATCHBACK";
  if (COUPE.has(base)) return "COUPE";
  return "SUV";
}
const junk = (e) => !e || /^(null|\d)$/.test(e.trim());
const BMW_EV = new Set(["i4", "i7", "iX3"]);
function fuel(brand, base, top, lineRows) {
  // The listing is the top version, so judge its own engine; fall back to the whole line when that cell is junk.
  const text = junk(top.engine) ? lineRows.map((r) => `${r.engine} ${r.version}`).join(" ") : `${top.engine} ${top.version}`;
  if (BMW_EV.has(base)) return "ELECTRIC";
  if (/mild.?hybrid|hybrid 48|48V/i.test(text) && !/plug-in|phev|\bhev\b|e:hev|full hybrid|hybrid thor|turbo hybrid/i.test(text)) return "GASOLINE";
  if (/hybrid|phev|hev\b|e:hev|dm-i|em-i|em-p|kết hợp môtơ|xăng\s*\+\s*điện|e-power/i.test(text)) return "HYBRID";
  if (/điện|electric|\bEV\b|\d+\s?km\b|kèm pin|gồm pin|e-tron|folgore|\bEQ[A-Z]?\b/i.test(text) || brand === "VinFast") return "ELECTRIC";
  if (/diesel|dầu|tdci|crdi|tdi\b|\d\.\dD\b|\bD\d\.\d|GD-FTV|RZ4E|DDTT|1GD|2GD|4N1\d|dCi|bi-turbo/i.test(text)) return "DIESEL";
  return "GASOLINE";
}

const groups = new Map();
for (const r of parsed.filter((p) => p.price)) {
  const base = r.line.replace(/\s*20\d\d\s*$/, "");
  const LIST_YEAR = 2026; // year of the price list being imported
  // Source typos happen (VnExpress lists the current Peugeot 5008 as "5008 2006"): a new-car price
  // list cannot carry a model year that old, so fall back to the list year instead of showing "đời 2006".
  const parsedYear = +(r.line.match(/(20\d\d)\s*$/) || [, LIST_YEAR])[1];
  const year = parsedYear < 2015 ? LIST_YEAR : parsedYear;
  const k = `${r.brand}|${base}`;
  (groups.get(k) ?? groups.set(k, []).get(k)).push({ ...r, base, year });
}
const out = [];
for (const [, all] of groups) {
  const year = Math.max(...all.map((r) => r.year));
  const cur = all.filter((r) => r.year === year);
  const top = cur.reduce((a, b) => (b.price > a.price ? b : a));
  const min = Math.min(...cur.map((r) => r.price));
  const make = BRAND[top.brand] ?? top.brand;
  const base = top.base;
  let model = top.version && top.version !== base && !/^(Tiêu chuẩn|Kèm pin)$/i.test(top.version) ? `${base} ${top.version}` : base;
  model = model.split(" ").filter((w, i, ws) => w.toLowerCase() !== ws[i - 1]?.toLowerCase()).join(" "); // versions often repeat the line name: "Tiguan" + "Tiguan Platinum"
  if (model.length > 60) model = model.slice(0, 60).trim();
  const eng = cur.map((r) => r.engine).find((e) => !junk(e));
  const range = cur.length > 1 ? ` Có ${cur.length} phiên bản, từ ${vnd(min)}.` : "";
  out.push({
    slug: `${slugify(make)}-${slugify(base)}-${year}`, make, model, year, priceVnd: top.price, mileageKm: 0,
    bodyType: bodyType(base, top), fuel: fuel(top.brand, base, top, cur), transmission: "AUTOMATIC", condition: "NEW",
    colors: ["#f2f2f2", "#1a1a1a", "#9aa0a6"],
    description: `${make} ${base} ${year} — ${top.segment[0].toLowerCase() + top.segment.slice(1)}${eng ? `, động cơ ${eng}` : ""}. Bản ${top.version || base} giá niêm yết ${vnd(top.price)}.${range} Giá niêm yết tham khảo tại thời điểm cập nhật (11/2026).`,
    source: top.lineUrl,
  });
}
out.sort((a, b) => a.make.localeCompare(b.make) || a.priceVnd - b.priceVnd);

process.stdout.write(`// GENERATED by scripts/import-prices.mjs from ${process.argv[2]} — do not edit by hand; fix the script or the input and regenerate.
import type { CarSeed } from "./cars.ts";

export const CARS_VN: CarSeed[] = [
${out.map((c) => "  " + JSON.stringify(c)).join(",\n")},
];
`);
