// Vietnamese mobile number: 10 digits, written solid or in groups ("0901 234 567", "+84 901.234.567").
// Local numbers keep the first 3 digits together so dates like 09-12-2025 never match.
const SEP = " ?[.-]? ?";
const PHONE = `(?:\\+?84${SEP}0?${SEP}[35789](?:${SEP}\\d){7}|0[35789]\\d(?:${SEP}\\d){6})\\d(?!\\d)`;

// Lookahead, so a rejected candidate does not hide a real number that starts inside it.
const CANDIDATES = new RegExp(`(?<![\\d+])(?=(${PHONE}))`, "g");
const ANOTHER_PHONE = new RegExp(`^ ?[.-]? ?${PHONE}`);
// 84.900.000.000 / 84 900 000 000 is a price of 84.9 billion, not +84 900 000 000.
const PRICE = /^84(?:(?:\.\d{3}){3}|(?: \d{3}){2} 000)$/;
// A neighbouring number that belongs to a word is separate from the phone: "Mazda 3 2022 0901 234 567", "0901 234 567 9h".
const WORD_NUMBER_BEFORE = /[\p{L}:/] ?\d{1,4}(?: (?:19|20)\d\d)? ?-? ?$/u;
const WORD_NUMBER_AFTER = /^(?: ?[.-]? \d{1,4}(?:[.,]\d+)? ?|[.-]\d{1,2})[\p{L}:/]/u;

/** First Vietnamese mobile number in the text as 0xxxxxxxxx, or null. Never cut out of a longer number. */
export function extractVnPhone(text: string): string | null {
  const t = text.normalize("NFKC").replace(/[–—]/g, "-").replace(/[()]/g, " ").replace(/[^\S\n]+/g, " ");
  for (const m of t.matchAll(CANDIDATES)) {
    const raw = m[1];
    const before = t.slice(0, m.index);
    const after = t.slice(m.index + raw.length);
    // A solid number stands on its own next to a space; a grouped one may be part of a longer grouped number.
    const grouped = /[ .-]/.test(raw);
    const joinedBefore = /\d[.-]$/.test(before) || (grouped && /\d ?-? ?$/.test(before) && !WORD_NUMBER_BEFORE.test(before));
    const joinedAfter =
      (grouped ? /^ ?[.-]? ?\d/ : /^[.-]\d/).test(after) && !ANOTHER_PHONE.test(after) && !WORD_NUMBER_AFTER.test(after);
    if (PRICE.test(raw) || joinedBefore || joinedAfter) continue;
    return `0${raw.replace(/\D/g, "").slice(-9)}`;
  }
  return null;
}

const DRIVE = "(?:lái thử|chạy thử|test[- ]?drive)";
const REFUSES = new RegExp(
  `(?:không|ko|chưa|khỏi|đừng) (?:(?:muốn|cần|có nhu cầu|phải|đặt lịch|đến|đi) )*${DRIVE}|(?:no|not|n['’]t) (?:(?:want|need|to|a|book) )*${DRIVE}`,
  "g",
);
const WANTS = new RegExp(
  [
    DRIVE,
    "đặt lịch(?! (?:bảo|sửa|tư vấn|gọi))|(?:hẹn|lịch) (?:xem|coi)|(?:xem|coi) (?:xe )?trực tiếp",
    "muốn (?:xem|coi) xe(?= này|\\s*[.,!?\\d]|\\s*$)",
    // "đến xem xe", "qua showroom", "ghé bên mình coi xe"; not "xem giá".
    "(?:đến|tới|qua|ghé|sang|đi) (?:(?:chỗ|bên|cửa hàng|tận nơi|để|em|mình|shop|anh|chị|đó) )*(?:(?:xem|coi)(?! giá)|showroom)",
    "(?:visit|come to) (?:the |your )?showroom|see the car in person",
    "試乗|시승|试驾|試駕|\\bessai|probefahrt|ทดลองขับ",
  ].join("|"),
);

/** True when the customer asked to test-drive or come see the car. Pass only the customer's own messages, oldest first. */
export function wantsTestDrive(customerTexts: string[]): boolean {
  for (const text of [...customerTexts].reverse()) {
    const q = text.toLowerCase().normalize("NFC").replace(/\s+/g, " ");
    const rest = q.replace(REFUSES, " ");
    if (WANTS.test(rest)) return true;
    if (rest !== q) return false; // the latest word on it is a refusal
  }
  return false;
}
