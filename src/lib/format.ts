const vnd = new Intl.NumberFormat("vi-VN");

export const formatVnd = (n: bigint | number) => `${vnd.format(n)} ₫`;
export const formatKm = (n: number, tag = "vi-VN") => `${n.toLocaleString(tag)} km`;

export const LABELS: Record<string, string> = {
  SEDAN: "Sedan", SUV: "SUV", HATCHBACK: "Hatchback", PICKUP: "Bán tải", COUPE: "Coupe", MPV: "MPV",
  GASOLINE: "Xăng", DIESEL: "Dầu", HYBRID: "Hybrid", ELECTRIC: "Điện",
  AUTOMATIC: "Tự động", MANUAL: "Số sàn",
  NEW: "Mới", USED: "Đã qua sử dụng", SOLD: "Đã bán",
};

// Price segment badge on cards (A14). Boundaries are inclusive on the lower end.
// Index into dict.segments: mainstream, premium, supercar.
export function segment(priceVnd: bigint | number): 0 | 1 | 2 {
  const p = Number(priceVnd);
  return p < 1e9 ? 0 : p <= 5e9 ? 1 : 2;
}
