// 34 tỉnh/thành sau sắp xếp hành chính 07/2025, mã biển số chính (đầu tiên) dùng để hiển thị.
// regRate: lệ phí trước bạ ô tô con lần đầu; plateFee: lệ phí cấp biển ô tô con.
// Đối chiếu 12/2026: Tuyên Quang 11% (NQ 15/2026/NQ-HĐND), Hải Phòng 12% toàn TP (NQ 14/2026/NQ-HĐND),
// Hà Tĩnh vẫn 11%. plateFee theo Thông tư 155/2025/TT-BTC (từ 01/01/2026).
// shortcut: tỉnh chưa có nghị quyết mới giữ mức của tỉnh lỵ cũ (vd Cần Thơ, Sơn La 12%) — một tỉnh
// có thể còn hai mức theo địa bàn cũ; đối chiếu lại khi HĐND ban hành mức thống nhất.
export type Province = { id: string; name: string; plates: string[]; regRate: number; plateFee: number };

const KV1 = 14_000_000; // khu vực I: Hà Nội, TP.HCM
const KV2 = 140_000; // khu vực II: các tỉnh, thành còn lại

const p = (id: string, name: string, plates: string[], regRate = 0.1, plateFee = KV2): Province => ({ id, name, plates, regRate, plateFee });

export const PROVINCES: Province[] = [
  p("ha-noi", "Hà Nội", ["29", "30", "31", "32", "33", "40"], 0.12, KV1),
  p("tp-hcm", "TP. Hồ Chí Minh", ["51", "50", "52", "53", "54", "55", "56", "57", "58", "59", "41", "61", "72"], 0.1, KV1),
  p("hai-phong", "Hải Phòng", ["15", "16", "34"], 0.12),
  p("da-nang", "Đà Nẵng", ["43", "92"]),
  p("hue", "Huế", ["75"]),
  p("can-tho", "Cần Thơ", ["65", "83", "95"], 0.12),
  p("cao-bang", "Cao Bằng", ["11"], 0.12),
  p("lang-son", "Lạng Sơn", ["12"], 0.12),
  p("quang-ninh", "Quảng Ninh", ["14"], 0.12),
  p("son-la", "Sơn La", ["26"], 0.12),
  p("lai-chau", "Lai Châu", ["25"]),
  p("dien-bien", "Điện Biên", ["27"]),
  p("tuyen-quang", "Tuyên Quang", ["22", "23"], 0.11),
  p("lao-cai", "Lào Cai", ["24", "21"]),
  p("thai-nguyen", "Thái Nguyên", ["20", "97"]),
  p("phu-tho", "Phú Thọ", ["19", "88", "28"]),
  p("bac-ninh", "Bắc Ninh", ["99", "98"]),
  p("hung-yen", "Hưng Yên", ["89", "17"]),
  p("ninh-binh", "Ninh Bình", ["35", "90", "18"]),
  p("thanh-hoa", "Thanh Hóa", ["36"]),
  p("nghe-an", "Nghệ An", ["37"]),
  p("ha-tinh", "Hà Tĩnh", ["38"], 0.11),
  p("quang-tri", "Quảng Trị", ["74", "73"]),
  p("quang-ngai", "Quảng Ngãi", ["76", "82"]),
  p("gia-lai", "Gia Lai", ["81", "77"]),
  p("dak-lak", "Đắk Lắk", ["47", "78"]),
  p("khanh-hoa", "Khánh Hòa", ["79", "85"]),
  p("lam-dong", "Lâm Đồng", ["49", "48", "86"]),
  p("dong-nai", "Đồng Nai", ["60", "93"]),
  p("tay-ninh", "Tây Ninh", ["70", "62"]),
  p("dong-thap", "Đồng Tháp", ["66", "63"]),
  p("vinh-long", "Vĩnh Long", ["64", "71", "84"]),
  p("an-giang", "An Giang", ["67", "68"]),
  p("ca-mau", "Cà Mau", ["69", "94"]),
];

export const DEFAULT_PROVINCE_ID = "tp-hcm"; // giá trong DB là giá lăn bánh TP.HCM
export const PROVINCE_COOKIE = "province";

export const findProvince = (id: string | undefined): Province =>
  PROVINCES.find((x) => x.id === id) ?? PROVINCES.find((x) => x.id === DEFAULT_PROVINCE_ID)!;

// Names customers still use: provinces merged in 07/2025 (their plate codes sit in the list above) and short forms.
const ALIASES: Record<string, string> = {
  "ha-noi": "ha noi|hn", "tp-hcm": "hồ chí minh|sài gòn|sai gon|tp ?hcm|hcm|sg|bình dương|binh duong|vũng tàu",
  "hai-phong": "hai phong|hải dương", "da-nang": "da nang|quảng nam", "can-tho": "can tho|sóc trăng|hậu giang",
  "tuyen-quang": "hà giang", "lao-cai": "yên bái", "thai-nguyen": "bắc kạn", "phu-tho": "vĩnh phúc|hòa bình",
  "bac-ninh": "bắc giang", "hung-yen": "thái bình", "ninh-binh": "nam định|hà nam", "quang-tri": "quảng bình",
  "quang-ngai": "kon tum", "gia-lai": "bình định(?! kỳ)", "dak-lak": "phú yên|đắc lắc", "khanh-hoa": "nha trang|ninh thuận",
  "lam-dong": "đắk nông|bình thuận", "dong-nai": "dong nai|bình phước", "tay-ninh": "long an", "dong-thap": "tiền giang",
  "vinh-long": "bến tre|trà vinh", "an-giang": "kiên giang", "ca-mau": "bạc liêu",
};
const PROVINCE_NAMES = PROVINCES.map((x) => {
  // "cao bằng" also means "as tall as", so it needs a word in front that points to a place.
  const name = x.id === "cao-bang" ? "(?:ở|tại|về|tỉnh|biển) cao bằng" : x.name.toLowerCase().replace("tp. ", "");
  return { province: x, re: new RegExp(`(?<![\\p{L}\\d])(?:${[name, ALIASES[x.id]].filter(Boolean).join("|")})(?![\\p{L}\\d])`, "u") };
});

/** The province named in a message, or null. With several, one that is not TP.HCM, whose price is always shown. */
export function provinceIn(text: string): Province | null {
  const t = text.toLowerCase().normalize("NFC").replace(/hoà/g, "hòa").replace(/hoá/g, "hóa");
  const found = PROVINCE_NAMES.filter((x) => x.re.test(t)).map((x) => x.province);
  return found.find((x) => x.id !== DEFAULT_PROVINCE_ID) ?? found[0] ?? null;
}
