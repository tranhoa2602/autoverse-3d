const vnd = new Intl.NumberFormat("vi-VN");

export const formatVnd = (n: bigint | number) => `${vnd.format(n)} ₫`;
export const formatKm = (n: number) => `${vnd.format(n)} km`;

export const LABELS: Record<string, string> = {
  SEDAN: "Sedan", SUV: "SUV", HATCHBACK: "Hatchback", PICKUP: "Bán tải", COUPE: "Coupe", MPV: "MPV",
  GASOLINE: "Xăng", DIESEL: "Dầu", HYBRID: "Hybrid", ELECTRIC: "Điện",
  AUTOMATIC: "Tự động", MANUAL: "Số sàn",
  NEW: "Mới", USED: "Đã qua sử dụng", SOLD: "Đã bán",
};
