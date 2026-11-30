const vnd = new Intl.NumberFormat("vi-VN");

export const formatVnd = (n: bigint | number) => `${vnd.format(n)} ₫`;
export const formatKm = (n: number) => `${vnd.format(n)} km`;

export const LABELS: Record<string, string> = {
  SEDAN: "Sedan", SUV: "SUV", HATCHBACK: "Hatchback", PICKUP: "Bán tải", COUPE: "Coupe", MPV: "MPV",
  GASOLINE: "Xăng", DIESEL: "Dầu", HYBRID: "Hybrid", ELECTRIC: "Điện",
  AUTOMATIC: "Tự động", MANUAL: "Số sàn",
  NEW: "Mới", USED: "Đã qua sử dụng", SOLD: "Đã bán",
};

// Price segment badge on cards (A14). Boundaries are inclusive on the lower end.
export function segment(priceVnd: bigint | number): "Phổ thông" | "Cao cấp" | "Siêu xe" {
  const p = Number(priceVnd);
  return p < 1e9 ? "Phổ thông" : p <= 5e9 ? "Cao cấp" : "Siêu xe";
}
