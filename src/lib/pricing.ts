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

  let importTaxNote: string;
  if (car.make === "VinFast") {
    importTaxNote = "0% (Sản xuất tại Việt Nam)";
  } else if (ASEAN_OR_CKD_BRANDS.has(car.make)) {
    importTaxNote = "0% – 15% (CKD / Nhập ASEAN ATIGA)";
  } else if (EU_BRANDS.has(car.make)) {
    importTaxNote = "21% – 30% (Nhập Châu Âu EVFTA)";
  } else {
    importTaxNote = "45% – 70% (Nhập nguyên chiếc MFN)";
  }

  let sctNote: string;
  if (car.fuel === "ELECTRIC") {
    sctNote = "3% (Xe thuần điện) + VAT 10%";
  } else if (car.bodyType === "PICKUP") {
    sctNote = "15% – 25% (Xe bán tải) + VAT 10%";
  } else if (car.fuel === "HYBRID") {
    sctNote = "35% – 70% (Ưu đãi Hybrid) + VAT 10%";
  } else if (msrpVnd > 5_000_000_000) {
    sctNote = "110% – 150% (Động cơ dung tích lớn) + VAT 10%";
  } else if (msrpVnd >= 1_500_000_000) {
    sctNote = "50% – 90% + VAT 10%";
  } else {
    sctNote = "35% – 45% + VAT 10%";
  }

  return {
    msrpVnd,
    showroomHcmVnd,
    showroomHanoiVnd,
    importTaxNote,
    sctNote,
    regTaxRateHcm: hcm,
    regTaxRateHanoi: hanoi,
    regTaxHcmVnd,
    regTaxHanoiVnd,
    plateAndRegFeeVnd: fixedFee,
  };
}
