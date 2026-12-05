// Vietnam automotive tax & showroom rolling-price calculation (2026 rules).
// Base MSRP in Vietnam already includes Import Duty (NK), Special Consumption Tax (TTĐB) and VAT (10%).
// Showroom rolling price (giá lăn bánh) adds Vietnam registration tax (lệ phí trước bạ),
// license plate fee, vehicle inspection, road maintenance fee, and mandatory civil liability insurance.

import { DEFAULT_PROVINCE_ID, type Province } from "./provinces.ts";

export type PricingInput = {
  make: string;
  bodyType: string;
  fuel: string;
  condition: string;
};

export type TaxBreakdown = {
  msrpVnd: number;
  showroomHcmVnd: number;
  showroomHanoiVnd: number;
  importTaxNote: string;
  importTaxRate: string;
  importTaxKind: "local" | "asean" | "eu" | "mfn";
  sctRate: string;
  sctKind: "ev" | "pickup" | "hybrid" | "large" | null;
  sctNote: string;
  regTaxRateHcm: number;
  regTaxRateHanoi: number;
  regTaxHcmVnd: number;
  regTaxHanoiVnd: number;
  plateAndRegFeeVnd: number;
};

const EU_BRANDS = new Set([
  "Mercedes-Benz", "BMW", "Audi", "Porsche", "Volvo", "Volkswagen",
  "Land Rover", "Jaguar", "MINI", "Bentley", "Rolls-Royce",
  "Aston Martin", "McLaren", "Lamborghini", "Ferrari", "Maserati", "Lotus",
]);

const ASEAN_OR_CKD_BRANDS = new Set([
  "Toyota", "Honda", "Hyundai", "Kia", "Mazda", "Mitsubishi",
  "Ford", "Suzuki", "Isuzu", "Nissan", "Peugeot", "Skoda", "Subaru",
]);

export function registrationRates(car: PricingInput) {
  if (car.condition === "USED") {
    return { hcm: 0.02, hanoi: 0.02, fixedFee: 2_000_000 };
  }
  if (car.fuel === "ELECTRIC") {
    // Nghị định 51/2025/NĐ-CP: 0% registration fee for battery EVs through Feb 2027.
    const plate = car.bodyType === "PICKUP" ? 350_000 : 14_000_000; // TT 155/2025, khu vực I
    return { hcm: 0, hanoi: 0, fixedFee: plate + 2_500_000 };
  }
  if (car.bodyType === "PICKUP") {
    return { hcm: 0.06, hanoi: 0.072, fixedFee: 350_000 + 3_500_000 };
  }
  return { hcm: 0.1, hanoi: 0.12, fixedFee: 14_000_000 + 2_500_000 };
}

/** Converts Vietnam list price (MSRP) to estimated TP.HCM showroom rolling price (rounded to 1M VND). */
export function msrpToShowroomPrice(msrpVnd: number, car: PricingInput): number {
  const { hcm, fixedFee } = registrationRates(car);
  const total = msrpVnd + Math.round(msrpVnd * hcm) + fixedFee;
  return Math.round(total / 1_000_000) * 1_000_000;
}

/**
 * Rolling price (giá lăn bánh) in a given province, re-derived from the stored TP.HCM price.
 * Used cars and EVs pay the same registration rate everywhere; only the plate fee differs.
 */
export function rollingPriceIn(showroomHcmVnd: bigint | number, car: PricingInput, province: Province): number {
  const hcmPrice = Number(showroomHcmVnd);
  if (province.id === DEFAULT_PROVINCE_ID) return hcmPrice;
  const hcm = registrationRates(car);
  const msrp = Math.max(0, (hcmPrice - hcm.fixedFee) / (1 + hcm.hcm));
  let rate: number;
  let fixed: number;
  if (car.condition === "USED") [rate, fixed] = [hcm.hcm, hcm.fixedFee];
  else if (car.bodyType === "PICKUP") [rate, fixed] = [province.regRate * 0.6, hcm.fixedFee];
  else [rate, fixed] = [car.fuel === "ELECTRIC" ? 0 : province.regRate, province.plateFee + 2_500_000];
  return Math.round((msrp * (1 + rate) + fixed) / 1_000_000) * 1_000_000;
}

/** Derives full Vietnam tax & showroom rolling-price breakdown from the stored showroom price (`priceVnd`). */
export function getVietnamTaxBreakdown(showroomPriceVnd: bigint | number, car: PricingInput): TaxBreakdown {
  const showroomHcmVnd = Number(showroomPriceVnd);
  const { hcm, hanoi, fixedFee } = registrationRates(car);

  // Back-calculate base MSRP (đã gồm thuế NK, TTĐB, VAT 10%) from showroom rolling price
  const msrpRaw = Math.max(0, (showroomHcmVnd - fixedFee) / (1 + hcm));
  const msrpVnd = Math.round(msrpRaw / 1_000_000) * 1_000_000;
  const regTaxHcmVnd = Math.round(msrpVnd * hcm);
  const regTaxHanoiVnd = Math.round(msrpVnd * hanoi);
  const showroomHanoiVnd = Math.round((msrpVnd + regTaxHanoiVnd + fixedFee) / 1_000_000) * 1_000_000;

  // Rate + kind feed the translated detail page; the Vietnamese notes stay for the chat assistant.
  const [importTaxRate, importTaxKind] =
    car.make === "VinFast" ? ["0%", "local"] as const
    : ASEAN_OR_CKD_BRANDS.has(car.make) ? ["0% – 15%", "asean"] as const
    : EU_BRANDS.has(car.make) ? ["21% – 30%", "eu"] as const
    : ["45% – 70%", "mfn"] as const;
  const importTaxNote = `${importTaxRate} (${{ local: "Sản xuất tại Việt Nam", asean: "CKD / Nhập ASEAN ATIGA", eu: "Nhập Châu Âu EVFTA", mfn: "Nhập nguyên chiếc MFN" }[importTaxKind]})`;

  const [sctRate, sctKind] =
    car.fuel === "ELECTRIC" ? ["3%", "ev"] as const
    : car.bodyType === "PICKUP" ? ["15% – 25%", "pickup"] as const
    : car.fuel === "HYBRID" ? ["35% – 70%", "hybrid"] as const
    : msrpVnd > 5_000_000_000 ? ["110% – 150%", "large"] as const
    : msrpVnd >= 1_500_000_000 ? ["50% – 90%", null] as const
    : ["35% – 45%", null] as const;
  const sctLabelVi = { ev: "Xe thuần điện", pickup: "Xe bán tải", hybrid: "Ưu đãi Hybrid", large: "Động cơ dung tích lớn" };
  const sctNote = `${sctRate}${sctKind ? ` (${sctLabelVi[sctKind]})` : ""} + VAT 10%`;

  return {
    msrpVnd,
    showroomHcmVnd,
    showroomHanoiVnd,
    importTaxNote,
    importTaxRate,
    importTaxKind,
    sctRate,
    sctKind,
    sctNote,
    regTaxRateHcm: hcm,
    regTaxRateHanoi: hanoi,
    regTaxHcmVnd,
    regTaxHanoiVnd,
    plateAndRegFeeVnd: fixedFee,
  };
}
