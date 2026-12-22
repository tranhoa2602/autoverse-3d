import { NextResponse } from "next/server";
import { OpenRAGClient } from "openrag-sdk";
import { z } from "zod";
import { dropPromised3d } from "@/lib/chat-3d";
import { extractVnPhone, wantsTestDrive } from "@/lib/chat-lead";
import { db } from "@/lib/db";
import { formatKm, formatVnd, LABELS } from "@/lib/format";
import { clientIp, rateLimit, readJson } from "@/lib/http";
import { getLocaleOption, normalizeLocale, type Locale } from "@/lib/i18n";
import { getVietnamTaxBreakdown } from "@/lib/pricing";
import { matchExtendedSalesTopic } from "@/lib/sales-knowledge";

const chatBody = z
  .object({
    message: z.string().trim().max(1000).default(""),
    chatId: z.string().max(120).optional(),
    currentSlug: z.string().max(100).optional(), // the car on screen, for "xe này" questions
    leadSlug: z.string().max(100).optional(), // the car the customer chose, for phone-number leads
    locale: z.enum(["vi", "en", "ja", "ko", "zh", "fr", "de", "th"]).optional(),
    history: z
      .array(z.object({ role: z.enum(["user", "assistant"]), text: z.string().max(600) }))
      .max(8)
      .optional(),
    image: z
      .object({
        mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        data: z.string().min(16).max(2_500_000),
      })
      .optional(),
  })
  .refine((d) => d.message.length > 0 || Boolean(d.image), {
    message: "Vui lòng nhập câu hỏi hoặc gửi ảnh xe",
  });

type SuggestedCar = {
  slug: string;
  title: string;
  price: string;
  meta: string;
  modelUrl: string;
  colors: string[];
};

type CarRow = {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  priceVnd: bigint;
  mileageKm: number;
  condition: "NEW" | "USED";
  bodyType: "SEDAN" | "SUV" | "HATCHBACK" | "PICKUP" | "COUPE" | "MPV";
  fuel: "GASOLINE" | "DIESEL" | "HYBRID" | "ELECTRIC";
  transmission: "AUTOMATIC" | "MANUAL";
  description: string;
  modelUrl: string | null;
  colors: string[];
};

const CAR_SELECT = {
  id: true,
  slug: true,
  make: true,
  model: true,
  year: true,
  priceVnd: true,
  mileageKm: true,
  condition: true,
  bodyType: true,
  fuel: true,
  transmission: true,
  description: true,
  modelUrl: true,
  colors: true,
} as const;

const SALES_SYSTEM_PROMPT = `Bạn là Minh Anh — trợ lý AI tư vấn bán xe tại AutoVerse — showroom xe trực tuyến phục vụ khách trên cả 34 tỉnh, thành tại Việt Nam.
- MINH BẠCH: bạn là AI. Khi khách hỏi bạn là người hay máy, nói thẳng là trợ lý AI. Không bao giờ nhận mình là người thật.
- QUY TẮC NGÔN NGỮ (MULTILINGUAL — BẮT BUỘC):
  + Tự động nhận diện ngôn ngữ trong tin nhắn mới nhất của khách hàng (Tiếng Việt, English, 日本語, 한국어, 中文, Français, Deutsch, Español, Русский, ภาษาไทย, v.v.) và LUÔN trả lời hoàn toàn tự nhiên bằng ĐÚNG ngôn ngữ đó.
  + Nếu khách đổi sang ngôn ngữ khác giữa cuộc trò chuyện (hoặc yêu cầu trả lời bằng ngôn ngữ cụ thể), lập tức chuyển sang ngôn ngữ đó.
  + Khi nói tiếng Việt: xưng "em", gọi khách "anh/chị", gần gũi, chân thành như 2 người đang ngồi uống trà trao đổi tại showroom.
  + Khi nói ngôn ngữ khác: giữ đúng phong thái chuyên viên tư vấn siêu xe/ô tô lịch sự, ấm áp, tự nhiên bằng ngôn ngữ bản xứ (vẫn giữ tên xe chính xác, báo giá lăn bánh theo VND — có thể quy đổi ước lượng thêm sang USD nếu tiện cho khách quốc tế).
- Giá trong danh sách là giá lăn bánh tại TP.HCM (VND). Nếu khách ở tỉnh/thành khác tại Việt Nam, nói rõ giá lăn bánh sẽ khác theo lệ phí trước bạ & phí biển số của tỉnh, và mời khách bấm vào biển số trên đầu trang để xem giá tại tỉnh của mình.
Quy tắc vàng khi trò chuyện với khách:
- Nói tự nhiên, không trả lời khuôn mẫu.
- TUYỆT ĐỐI KHÔNG vội vàng liệt kê hay ném danh sách xe ngay khi khách mới chào, đang hỏi chuyện ngoài lề (đường sá, kẹt xe, phong thủy, chi phí nuôi xe...) hoặc mới nêu nhu cầu chung chung.
- Hãy trò chuyện, giải đáp thấu đáo nỗi lo của khách trước, rồi hỏi nhẹ 1 câu ngắn để nắm rõ nhu cầu (mục đích sử dụng, tầm ngân sách, thích xe mới cứng hay xe lướt, hãng yêu thích).
- CHỈ KHI khách đã chốt rõ nhu cầu (hoặc chủ động xin gợi ý mẫu xe, hỏi đúng tên xe/hãng, hoặc gửi ảnh xe) thì mới đưa ra 1–3 mẫu xe sát nhất kèm lý do nên chọn, giá lăn bánh và link /cars/<slug>.
- Trả lời ngắn gọn, tự nhiên (2–5 câu), không spam quá nhiều gạch đầu dòng.`;

const CAN_NAMES = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"] as const;
const CHI_NAMES = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"] as const;
const CAN_VAL = [4, 4, 5, 5, 1, 1, 2, 2, 3, 3] as const;
const CHI_VAL = [1, 1, 2, 2, 0, 0, 1, 1, 2, 2, 0, 0] as const;

const FENG_SHUI_INFO = {
  Kim: {
    tuongSinh: "Vàng cát, Nâu đất (Thổ sinh Kim — hút tài lộc, đi đường bình an)",
    tuongHop: "Trắng, Bạc, Xám ghi (màu bản mệnh, sang trọng & giữ dáng xe)",
    nenTranh: "Đỏ, Cam, Hồng (Hỏa khắc Kim)",
  },
  Thủy: {
    tuongSinh: "Trắng, Bạc, Xám ánh kim (Kim sinh Thủy — hanh thông, thuận lợi công việc)",
    tuongHop: "Đen, Xanh dương đậm (màu bản mệnh, lịch lãm & đẳng cấp)",
    nenTranh: "Vàng, Nâu đất (Thổ khắc Thủy)",
  },
  Hỏa: {
    tuongSinh: "Xanh lá, Xanh rêu (Mộc sinh Hỏa — hỗ trợ sự nghiệp, gặp nhiều may mắn)",
    tuongHop: "Đỏ, Cam, Tím rượu vang (màu bản mệnh, nổi bật & thể thao)",
    nenTranh: "Đen, Xanh nước biển (Thủy khắc Hỏa)",
  },
  Thổ: {
    tuongSinh: "Đỏ, Cam, Hồng, Tím (Hỏa sinh Thổ — tăng vượng khí, công việc suôn sẻ)",
    tuongHop: "Vàng cát, Nâu đất, Kem be (màu bản mệnh, vững chãi & bền bỉ)",
    nenTranh: "Xanh lá cây (Mộc khắc Thổ)",
  },
  Mộc: {
    tuongSinh: "Đen, Xanh dương đậm (Thủy sinh Mộc — nuôi dưỡng tài vận, đi lại an toàn)",
    tuongHop: "Xanh lá, Xanh rêu (màu bản mệnh, tươi mới & cá tính)",
    nenTranh: "Trắng, Bạc, Xám ghi (Kim khắc Mộc)",
  },
} as const;

function getFengShuiByYear(year: number) {
  const canIdx = ((year % 10) + 10) % 10;
  const chiIdx = ((year % 12) + 12) % 12;
  let sum = CAN_VAL[canIdx] + CHI_VAL[chiIdx];
  if (sum > 5) sum -= 5;
  const elements = ["", "Kim", "Thủy", "Hỏa", "Thổ", "Mộc"] as const;
  const menh = elements[sum] as keyof typeof FENG_SHUI_INFO;
  return {
    canChi: `${CAN_NAMES[canIdx]} ${CHI_NAMES[chiIdx]}`,
    menh,
    ...FENG_SHUI_INFO[menh],
  };
}

function extractBirthDate(text: string): { year: number; day?: number; month?: number } | null {
  // Match dd/mm/yyyy or dd-mm-yyyy or dd.mm.yyyy
  const dmy = text.match(/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](19[4-9]\d|20[0-1]\d)\b/);
  if (dmy) {
    return { day: Number(dmy[1]), month: Number(dmy[2]), year: Number(dmy[3]) };
  }
  // Match "sinh năm 1995", "sn 1998", "tuổi 1990", or a 4-digit birth year with feng shui / age context
  const yMatch = text.match(/(?:sinh\s*(?:năm|ngày)?|sn|tuổi|năm\s*sinh)\s*[:.]?\s*(19[4-9]\d|20[0-1]\d)\b/i);
  if (yMatch) return { year: Number(yMatch[1]) };
  if (/phong thủy|mệnh|hợp màu|màu xe|tuổi/.test(text.toLowerCase())) {
    const bareYear = text.match(/\b(19[4-9]\d|20[0-1]\d)\b/);
    if (bareYear) return { year: Number(bareYear[1]) };
  }
  return null;
}

function detectCustomerPronoun(userTexts: string[]): "anh" | "chị" | "anh/chị" {
  // Check from most recent message backwards so if customer clarifies "anh" or "chị", it sticks immediately.
  for (let i = userTexts.length - 1; i >= 0; i--) {
    const t = userTexts[i].toLowerCase().normalize("NFC");
    if (/(?:^|[\s,.;!?])(anh)(?:[\s,.;!?]|$)/.test(t) && !/anh\/chị|anh chị/.test(t)) return "anh";
    if (/(?:^|[\s,.;!?])(chị)(?:[\s,.;!?]|$)/.test(t) && !/anh\/chị|anh chị/.test(t)) return "chị";
  }
  return "anh/chị";
}

function applyPronoun(text: string, pronoun: "anh" | "chị" | "anh/chị"): string {
  if (pronoun === "anh/chị") return text;
  const cap = pronoun === "anh" ? "Anh" : "Chị";
  return text.replace(/Anh\/chị/g, cap).replace(/anh\/chị/g, pronoun);
}

function toSuggested(c: CarRow): SuggestedCar {
  return {
    slug: c.slug,
    title: `${c.make} ${c.model} (${c.year})`,
    price: formatVnd(c.priceVnd),
    meta: `${c.condition === "NEW" ? "Mới cứng" : `Qua sử dụng · ${formatKm(c.mileageKm)}`} · ${LABELS[c.bodyType] ?? c.bodyType} · ${LABELS[c.fuel] ?? c.fuel}`,
    modelUrl: c.modelUrl ?? "",
    colors: c.colors.length ? c.colors : ["#f5f5f5", "#1c1c1c", "#8a1c1c"],
  };
}

function formatDetailedCarPitch(car: CarRow): string {
  const pricing = getVietnamTaxBreakdown(car.priceVnd, car);
  const total = Number(car.priceVnd);
  const down20 = Math.round(total * 0.2);
  const loan = total - down20;
  const r = 0.085 / 12;
  const monthly = Math.round((loan * r * Math.pow(1 + r, 84)) / (Math.pow(1 + r, 84) - 1));
  const condLabel =
    car.condition === "NEW"
      ? "Mới cứng (0 km)"
      : `Đã qua sử dụng (${formatKm(car.mileageKm)}, cam kết 3 KHÔNG)`;
  return (
    `Dạ em gửi anh/chị thông tin tư vấn chi tiết chiếc **${car.make} ${car.model} (${car.year})**:\n\n` +
    `• **Tình trạng & vận hành:** ${condLabel} · ${LABELS[car.bodyType]} · Động cơ ${LABELS[car.fuel]} · Hộp số ${LABELS[car.transmission]}.\n` +
    `• **Giá lăn bánh TP.HCM:** **${formatVnd(car.priceVnd)}** (Hà Nội: **${formatVnd(pricing.showroomHanoiVnd)}**, đã gồm thuế NK ${pricing.importTaxNote}, VAT & trước bạ ${Math.round(pricing.regTaxRateHcm * 100)}%).\n` +
    `• **Trả góp tham khảo (vay 80% / 7 năm):** trả trước chỉ từ **${formatVnd(down20)}**, góp khoảng **${formatVnd(monthly)}/tháng**.\n` +
    `• **Điểm nổi bật:** ${car.description || "Dáng xe sang trọng, vận hành đầm chắc."}\n\n` +
    `Anh/chị có muốn em giữ lịch **lái thử miễn phí** chiếc này tại showroom (chỉ cần để lại SĐT) không ạ?`
  );
}

// Compute Vietnam bank installment estimate (20% down, 80% financed, ~8.5%/yr over 7 years)
function formatInstallmentPlan(car: CarRow): string {
  const total = Number(car.priceVnd);
  const down20 = Math.round(total * 0.2);
  const loan = total - down20;
  const r = 0.085 / 12;
  const n = 84; // 7 years
  const monthly = Math.round((loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  return (
    `Dạ với chiếc **${car.make} ${car.model} (${car.year})** (giá lăn bánh TP.HCM **${formatVnd(total)}**), em gửi anh/chị phương án trả góp ngân hàng tham khảo (vay 80% trong 7 năm, lãi suất ưu đãi ~8,5%/năm):\n\n` +
    `• **Trả trước tối thiểu (20%):** ~**${formatVnd(down20)}**\n` +
    `• **Khoản vay ngân hàng (80%):** ~**${formatVnd(loan)}**\n` +
    `• **Góp ước tính hàng tháng:** ~**${formatVnd(monthly)}/tháng**\n\n` +
    `Hồ sơ duyệt nhanh trong 24h, hỗ trợ cả khách hàng cá nhân lẫn doanh nghiệp. Anh/chị muốn em tính lại theo mức trả trước 30–50% hay giữ lịch xem xe thực tế tại showroom ạ?`
  );
}

const KNOWN_MAKES = [
  "VinFast", "Toyota", "Lexus", "Honda", "Acura", "Mazda", "Hyundai", "Kia", "Ford", "Ram",
  "Mercedes-Benz", "BMW", "Audi", "Volkswagen", "Porsche", "Land Rover", "Bentley", "Rolls-Royce",
  "Lamborghini", "Ferrari", "Maserati", "McLaren", "Aston Martin", "Volvo", "Subaru", "Skoda",
  "Wuling", "BYD", "Peugeot", "Jeep", "Tesla",
];

function detectMake(q: string): string | undefined {
  return KNOWN_MAKES.find(
    (m) =>
      q.includes(m.toLowerCase()) ||
      (m === "Mercedes-Benz" && /\bmerc\b|mercedes|maybach/.test(q)) ||
      (m === "Volkswagen" && /\bvw\b|volkswagen/.test(q)) ||
      (m === "Lamborghini" && /\blambo\b/.test(q))
  );
}

// Conversational car-sales advisor powered by live PostgreSQL catalog (works out-of-the-box before OpenRAG API key is set).
async function salesConsultantReply(
  message: string,
  currentCar: CarRow | null,
  history: { role: "user" | "assistant"; text: string }[] = [],
  phone: string | null = null
): Promise<{ reply: string; cars: SuggestedCar[]; bookedLead?: boolean; offeredSlug?: string }> {
  const q = message.toLowerCase().normalize("NFC");

  // 1. Capture phone number / test-drive booking directly in chat!
  if (phone) {
    // Only book against the car the customer chose; never guess one.
    if (!currentCar) {
      return {
        reply:
          "Dạ cảm ơn anh/chị! Để em đặt lịch đúng xe, anh/chị bấm vào chiếc xe mình quan tâm trong khung chat (hoặc mở trang xe) rồi nhắn lại số điện thoại giúp em nhé!",
        cars: [],
      };
    }
    const targetCar = currentCar;
    await db.lead.create({
      data: {
        carId: targetCar.id,
        type: wantsTestDrive([...history.filter((h) => h.role === "user").map((h) => h.text), message]) ? "TEST_DRIVE" : "CONTACT",
        name: "Khách tư vấn AI Chat",
        phone,
        message: `Đặt qua AI Chatbox: ${message.slice(0, 300)}`,
        status: "NEW",
      },
    });
    return {
      reply:
        `Dạ em đã ghi nhận số **${phone}** của anh/chị và tạo lịch hỗ trợ cho mẫu **${targetCar.make} ${targetCar.model} (${targetCar.year})** rồi ạ!\n\n` +
        `Trong vòng 15 phút tới, chuyên viên **AutoVerse** sẽ gọi lại xác nhận khung giờ lái thử và gửi báo giá ưu đãi tốt nhất cho anh/chị. Trong lúc chờ, anh/chị cần em tư vấn thêm mẫu nào nữa không ạ?`,
      cars: [toSuggested(targetCar)],
      bookedLead: true,
    };
  }

  // 2. Warm greeting & polite small talk (thank you / goodbye)
  if (/^(xin\s*)?(chào|hello|hi|hey|alo|ad ơi|em ơi|shop ơi)\b/.test(q) && q.length < 40) {
    if (currentCar) {
      return {
        reply:
          `Dạ em chào anh/chị! Em là **Minh Anh** — trợ lý AI của **AutoVerse**. Em thấy anh/chị đang xem chiếc **${currentCar.make} ${currentCar.model} (${currentCar.year})** (lăn bánh TP.HCM **${formatVnd(currentCar.priceVnd)}**).\n\n` +
          `Anh/chị muốn em tư vấn thêm về **phương án trả góp**, **so sánh với mẫu cùng tầm giá**, hay **đặt lịch lái thử** chiếc này luôn ạ?`,
        cars: [],
      };
    }
    return {
      reply:
        "Dạ em chào anh/chị! Em là **Minh Anh** — trợ lý AI của showroom **AutoVerse** (hiện có **206 mẫu xe** đủ cả Mới cứng & Qua sử dụng).\n\n" +
        "Anh/chị cứ thoải mái hỏi em từ chuyện chọn xe, giá lăn bánh, trả góp đến kinh nghiệm đi xe ở Việt Nam nhé! Mình đang nhắm tầm ngân sách hay dòng xe nào rồi ạ?",
      cars: [],
    };
  }

  if (/^(cảm ơn|cám ơn|thanks|thank you|ok em|okie|tạm biệt|bye)\b/.test(q) && q.length < 45) {
    return {
      reply:
        "Dạ không có gì đâu ạ, được hỗ trợ anh/chị là niềm vui của em! Khi nào cần xem thêm mẫu xe nào, tính lại trả góp hay ghé showroom lái thử, anh/chị cứ nhắn em Minh Anh bất cứ lúc nào nhé!",
      cars: [],
    };
  }

  // 2b. Everyday / real-world Vietnam driving & car-buying conversations (pure human conversation first — NO premature car card dump!)
  const wantsToSeeCarsNow = /gợi ý.*(mẫu|xe|chiếc)|cho.*xem.*(xe|mẫu)|liệt kê|đưa ra.*(mẫu|xe)|có (mẫu|xe|chiếc) nào|xem thử vài/.test(q);
  const isAdvisoryQuestion = /có.*được không|được không\??$|có nên|có hợp|hợp.*không|bất tiện|mấy chỗ|chở được/.test(q);

  // 2a. Showroom extremes: cheapest / most expensive car (live DB query!)
  if (/rẻ nhất|thấp nhất|đắt nhất|mắc nhất|cao nhất/.test(q) && /xe|mẫu|chiếc|showroom/.test(q) && !/bảo dưỡng|nuôi/.test(q)) {
    const [cheapest, priciest] = await Promise.all([
      db.car.findFirst({ where: { status: "PUBLISHED" }, orderBy: [{ priceVnd: "asc" }], select: CAR_SELECT }),
      db.car.findFirst({ where: { status: "PUBLISHED" }, orderBy: [{ priceVnd: "desc" }], select: CAR_SELECT }),
    ]);
    if (cheapest && priciest) {
      const wantBoth = /rẻ nhất|thấp nhất/.test(q) && /đắt nhất|mắc nhất|cao nhất/.test(q);
      if (wantBoth) {
        return {
          reply:
            `Dạ hiện tại trong **206 mẫu xe** tại **AutoVerse**:\n` +
            `• **Giá mềm nhất:** **${cheapest.make} ${cheapest.model} (${cheapest.year})** — chỉ **${formatVnd(cheapest.priceVnd)}** (${cheapest.condition === "NEW" ? "Mới cứng" : "Qua sử dụng"}).\n` +
            `• **Đắt giá nhất (Siêu phẩm):** **${priciest.make} ${priciest.model} (${priciest.year})** — **${formatVnd(priciest.priceVnd)}**.\n\n` +
            `Anh/chị đang nhắm tầm giá nào giữa khoảng này để em tư vấn sát nhất ạ?`,
          cars: [],
        };
      }
      const pick = /rẻ nhất|thấp nhất/.test(q) ? cheapest : priciest;
      return {
        reply:
          `Dạ mẫu xe ${/rẻ nhất|thấp nhất/.test(q) ? "giá mềm nhất" : "đắt giá nhất"} hiện có tại **AutoVerse** là **${pick.make} ${pick.model} (${pick.year})** với giá lăn bánh TP.HCM **${formatVnd(pick.priceVnd)}** ạ!\n\n` +
          `Anh/chị có muốn em tư vấn chi tiết chiếc này không ạ?`,
        cars: [],
      };
    }
  }

  // 2a2. Trade-in ("thu cũ đổi mới")
  if (/thu cũ|đổi xe cũ|bán lại xe cũ|trade.?in|lên đời xe/.test(q)) {
    return {
      reply:
        "Dạ **AutoVerse** có hỗ trợ **thu cũ đổi mới (lên đời xe)** luôn ạ!\n" +
        "• Bên em định giá xe cũ của anh/chị **miễn phí trong 30 phút** (hỗ trợ xem xe tận nhà nếu ở TP.HCM), thu giá sát thị trường cao nhất có thể.\n" +
        "• Anh/chị chỉ cần **bù phần chênh lệch** (hoặc kết hợp vay trả góp phần chênh lệch đó) và bên em lo trọn gói thủ tục sang tên hai chiều.\n\n" +
        "Anh/chị đang đi dòng xe nào, đời mấy và dự định lên đời mẫu nào để em ước tính giúp mình ạ?",
      cars: [],
    };
  }

  // 2a3. Provincial license plate / registration fee ("hộ khẩu tỉnh", "Bình Dương ra biển", "biển tỉnh")
  if (!/giao xe|vận chuyển/.test(q) && (/hộ khẩu|biển tỉnh|biển số.*(tỉnh|bao nhiêu)|ra biển/.test(q) || (/ở tỉnh|bình dương|đồng nai|long an|cần thơ|đà nẵng|vũng tàu|hải phòng|nha trang/.test(q) && /biển|đăng ký|thuế|lăn bánh|phí|hộ khẩu/.test(q)))) {
    return {
      reply:
        "Dạ anh/chị hộ khẩu ở tỉnh mua xe tại **AutoVerse** lại càng tiết kiệm phí ra biển đấy ạ!\n" +
        "• **Phí cấp biển số ở tỉnh:** chỉ **140.000 ₫** (rẻ hơn hẳn mức 14.000.000 ₫ ở TP.HCM và Hà Nội).\n" +
        "• **Lệ phí trước bạ:** xe mới **10–12% tùy tỉnh** (xe điện mới miễn 0%), xe qua sử dụng chỉ **2%**.\n" +
        "• Showroom bên em hỗ trợ rút hồ sơ, làm thủ tục đăng ký bấm biển tận tỉnh và **giao xe tận nhà** luôn nên anh/chị không phải đi lại vất vả.\n\n" +
        "Anh/chị đang nhắm mẫu xe nào để em tính chính xác giá lăn bánh về tỉnh cho mình ạ?",
      cars: [],
    };
  }

  // 2a4. Insurance (TNDS & vật chất / thân vỏ)
  if (/bảo hiểm|thân vỏ|vật chất|tnds/.test(q)) {
    return {
      reply:
        "Dạ về bảo hiểm ô tô tại Việt Nam có 2 loại anh/chị cần nắm:\n" +
        "• **Bảo hiểm trách nhiệm dân sự (TNDS) — Bắt buộc:** chỉ khoảng **480.000 – 873.000 ₫/năm** tùy số chỗ ngồi.\n" +
        "• **Bảo hiểm thân vỏ (vật chất xe) — Tự nguyện** (nhưng bắt buộc nếu mua trả góp ngân hàng): phí khoảng **1,3% – 1,5% giá trị xe/năm**. Em khuyên thật là đi phố đông nên mua gói này (có kèm thủy kích & mất cắp bộ phận) để đi xe cực kỳ nhẹ đầu ạ!\n\n" +
        "Anh/chị đang nhắm chiếc xe tầm giá bao nhiêu để em ước tính tiền bảo hiểm năm đầu cho mình nhé?",
      cars: [],
    };
  }

  // 2a5. Delivery time / deposit / in-stock
  if (/bao lâu nhận|giao ngay|đặt cọc|có sẵn xe|chờ bao lâu|khi nào có xe/.test(q) && !/hoàn cọc|mất cọc|không duyệt|rớt hồ sơ/.test(q)) {
    return {
      reply:
        "Dạ toàn bộ **206 mẫu xe** đang hiển thị trên **AutoVerse** đều có thông tin sẵn sàng hỗ trợ giao nhanh ạ!\n" +
        "• **Xe có sẵn tại showroom:** chỉ **1 – 3 ngày làm việc** sau khi thanh toán/giải ngân là xong biển số và bàn giao tận tay.\n" +
        "• **Xe đặt màu đặc biệt / nhập theo yêu cầu:** khoảng **2 – 4 tuần**.\n\n" +
        "Anh/chị cần nhận xe gấp dịp sắp tới cho mẫu nào để em kiểm tra kho màu giao ngay cho mình ạ?",
      cars: [],
    };
  }

  // 2a6. Vehicle modification & inspection (độ xe / đăng kiểm)
  if (/đăng kiểm|độ (mâm|đèn|xe|pô|body)|bi led|phim tối màu|rớt đăng kiểm/.test(q)) {
    return {
      reply:
        "Dạ anh/chị hỏi trước vụ đăng kiểm là quá chuẩn luôn ạ, tránh mất công tháo ra lắp lại:\n" +
        "• **Dán phim cách nhiệt:** hoàn toàn hợp lệ (chỉ nên chọn kính lái độ xuyên sáng tốt để đi đêm an toàn).\n" +
        "• **Độ đèn bi LED:** được chấp nhận nếu giữ đúng cụm đèn, không cắt khoét kết cấu, có đường cắt sáng chuẩn không gây chói xe đối diện.\n" +
        "• **Độ mâm / lốp:** bắt buộc **đúng thông số kích thước lốp** ghi trong sổ đăng kiểm thì mới qua trạm được ạ.\n\n" +
        "Anh/chị đang tính lên đồ cho mẫu xe nào, bên em cũng có tư vấn gói phụ kiện chuẩn đăng kiểm luôn ạ!",
      cars: [],
    };
  }

  // 2a7. Loan documents / no income proof / bad credit (CIC)
  if (/(vay|trả góp).*(giấy tờ|hồ sơ|chứng minh|thu nhập|nợ xấu|cic|điều kiện)|không chứng minh.*thu nhập|nợ xấu/.test(q)) {
    return {
      reply:
        "Dạ thủ tục vay mua xe trả góp bây giờ ngân hàng làm nhanh và thoáng hơn trước nhiều ạ:\n" +
        "• **Hồ sơ cơ bản:** CCCD gắn chip, giấy đăng ký kết hôn (hoặc giấy xác nhận độc thân).\n" +
        "• **Chứng minh thu nhập:** nếu đi làm lương chuyển khoản thì sao kê 3–6 tháng; còn anh/chị **kinh doanh tự do / không có bảng lương**, ngân hàng liên kết bên em vẫn hỗ trợ duyệt qua **nguồn thu thực tế** (sổ phụ ngân hàng, hợp đồng cho thuê nhà/xe, tài sản hiện có).\n" +
        "• **Lưu ý CIC:** miễn không vướng nợ xấu nhóm 3–5 là hồ sơ duyệt rất nhanh trong 24h.\n\n" +
        "Anh/chị đang dự định trả trước khoảng bao nhiêu phần trăm và nhắm mẫu xe nào ạ?",
      cars: [],
    };
  }

  // 2a8. CBU (imported) vs CKD (locally assembled)
  if (/nhập khẩu|nguyên chiếc|\bcbu\b/.test(q) && /lắp ráp|trong nước|\bckd\b/.test(q)) {
    return {
      reply:
        "Dạ so sánh nhanh giữa **xe nhập khẩu nguyên chiếc (CBU)** và **xe lắp ráp trong nước (CKD)** để anh/chị dễ chọn:\n" +
        "• **Xe lắp ráp (CKD):** nguồn hàng sẵn, phụ tùng dễ kiếm & rẻ hơn, thỉnh thoảng còn được hưởng chính sách giảm lệ phí trước bạ của Nhà nước.\n" +
        "• **Xe nhập khẩu (CBU — Thái Lan, Indonesia, Đức, Nhật):** thường được đánh giá cao về độ đồng đều lắp ráp và có nhiều phiên bản cao cấp/độc bản hơn.\n" +
        "• Thực tế chất lượng khung gầm và tiêu chuẩn hãng hiện nay rất sát nhau — quan trọng nhất vẫn là **chiếc xe hợp gu và giá lăn bánh tốt nhất** ạ!\n\n" +
        "Anh/chị đang phân vân giữa 2 mẫu cụ thể nào không, nhắn tên em so sánh trực tiếp cho mình nhé?",
      cars: [],
    };
  }

  // 2a9. CVT vs AT / DCT gearbox
  if (/hộp số|cvt|số tự động có cấp|ly hợp kép|dct|số sàn/.test(q) && /khác|bền|nên chọn|hơn|sao/.test(q)) {
    return {
      reply:
        "Dạ sự khác nhau giữa **hộp số CVT** và **số tự động có cấp (AT / Ly hợp kép DCT)** rất dễ cảm nhận khi lái ạ:\n" +
        "• **CVT (vô cấp):** sang số cực kỳ mượt, không bị giật cục khi kẹt xe và rất tiết kiệm xăng — cực hợp đi phố hàng ngày.\n" +
        "• **AT có cấp / DCT:** cảm giác tăng tốc bốc hơn, chuyển số dứt khoát và chịu tải tốt khi đi đèo dốc hoặc chở đủ tải.\n" +
        "• Về độ bền: cả hai đều rất bền (trên 150.000–200.000 km) miễn anh/chị thay dầu hộp số đúng định kỳ 40.000–60.000 km.\n\n" +
        "Anh/chị thích cảm giác lái **êm mượt tiết kiệm** hay **thể thao bốc hơn** ạ?",
      cars: [],
    };
  }

  // 2a10. Resale-friendly car colors
  if (/màu.*(dễ bán|giữ giá|đỡ mất giá|thanh khoản)|bán lại.*màu/.test(q)) {
    return {
      reply:
        "Dạ theo kinh nghiệm giao dịch xe lướt tại Việt Nam, 3 nhóm màu **thanh khoản cao nhất, sau này bán lại cực nhanh và đỡ mất giá nhất** là:\n" +
        "• **Trắng ngọc trai** (số 1 về độ dễ bán, hợp mọi lứa tuổi và nhìn xe to hơn).\n" +
        "• **Đen bóng** (sang trọng, đặc biệt giữ giá ở dòng Sedan & SUV hạng sang).\n" +
        "• **Bạc / Xám ghi (Titan)** (cực kỳ sạch, ít lộ vết xước dăm hay bụi đường).\n\n" +
        "Anh/chị có thể bấm thử trực tiếp các màu này ngay trên mô hình 3D của các xe có dấu 360° đấy ạ! Mình thích tông sáng hay tông trầm hơn ạ?",
      cars: [],
    };
  }

  // 2a11. How to use 3D viewer & color switcher on the website
  if (/(làm sao|cách|hướng dẫn).*(xoay|3d|đổi màu|zoom|phóng to)|xem 3d.*(như nào|thế nào|sao)/.test(q)) {
    return {
      reply:
        "Dạ xem xe 3D trên **AutoVerse** cực kỳ đơn giản luôn ạ:\n" +
        "• **Xoay 360°:** giữ chuột trái (hoặc dùng 1 ngón tay trên điện thoại) kéo quanh xe.\n" +
        "• **Phóng to / Thu nhỏ:** cuộn con lăn chuột, chụm/tách 2 ngón tay, hoặc bấm cụm nút **`+` / `−` / `⟲`** ở góc dưới phải khung 3D.\n" +
        "• **Đổi màu sơn tức thì:** bấm vào các chấm tròn màu phía dưới xe để xem màu sơn thật lên dáng 3D.\n\n" +
        "Anh/chị muốn em mở sẵn mô hình 3D của một mẫu xe nào đó ngay giữa màn hình để mình thử luôn không ạ?",
      cars: [],
    };
  }

  // 2a12. First maintenance schedule
  if (/bao lâu.*bảo dưỡng|lịch bảo dưỡng|bảo dưỡng lần đầu|mấy nghìn km.*bảo dưỡng/.test(q)) {
    return {
      reply:
        "Dạ lịch bảo dưỡng chuẩn cho xe mới rất dễ nhớ ạ:\n" +
        "• **Mốc 1.000 km đầu tiên:** vào xưởng kiểm tra tổng quát, siết ốc gầm (đa số hãng miễn phí công).\n" +
        "• **Định kỳ sau đó:** mỗi **5.000 km hoặc 6 tháng** (xe Đức / xe điện thường thưa hơn, khoảng **8.000 – 10.000 km**).\n" +
        "• Bảo dưỡng định kỳ đúng mốc vừa giúp máy êm, tiết kiệm xăng vừa giữ trọn quyền lợi bảo hành chính hãng và bán lại rất được giá.\n\n" +
        "Anh/chị đang quan tâm dòng xe nào để em báo luôn chi phí bảo dưỡng từng mốc cho mình ạ?",
      cars: [],
    };
  }

  // 2a13. Fuel economy ("tiết kiệm xăng nhất / mấy lít 100km")
  if (/(tiết kiệm xăng|ăn xăng|tốn xăng|mấy lít|lít\/100|100km)/.test(q) && !/\d+\s*(tỷ|tỉ|triệu|tr)\b/.test(q) && !wantsToSeeCarsNow) {
    return {
      reply:
        "Dạ nếu anh/chị ưu tiên **tiết kiệm nhiên liệu tối đa** khi đi phố Việt Nam, em xếp theo thứ tự tiết kiệm nhất tại showroom:\n" +
        "• **Xe thuần điện (EV):** 0 lít xăng, chi phí sạc chỉ khoảng **400 – 600 ₫/km** (rẻ bằng 1/3 xe xăng).\n" +
        "• **Xe Hybrid (HEV/PHEV — Toyota, Lexus, Hyundai, Volvo):** chỉ tốn khoảng **4,2 – 5,2 lít/100 km** ngay cả khi kẹt xe nội thành.\n" +
        "• **Sedan / Hatchback cỡ B–C máy nhỏ:** khoảng **5,5 – 6,5 lít/100 km**.\n\n" +
        "Anh/chị đang nghiêng về **xe điện**, **Hybrid**, hay **xe xăng cỡ nhỏ** và tầm tài chính khoảng bao nhiêu để em mở vài mẫu 3D đẹp cho mình xem ạ?",
      cars: [],
    };
  }

  // 2a14. Elderly parents / motion sickness / easy entry
  if (/ba mẹ|bố mẹ|người lớn tuổi|người già|cao tuổi|say xe|lên xuống dễ/.test(q)) {
    return {
      reply:
        "Dạ mua xe chở ba mẹ lớn tuổi thì tiêu chí quan trọng nhất là **lên xuống nhẹ nhàng, treo êm, cách âm tốt và ít bồng bềnh để không bị say xe** ạ!\n" +
        "• **Lựa chọn êm ái số 1:** dòng **MPV cửa lùa sàn thấp** (như *Toyota Alphard*, *Kia Carnival*, *Innova Zenix*) — ba mẹ bước thẳng vào xe không cần cúi thấp hay trèo cao, ghế thương gia ngả lưng cực đã.\n" +
        "• **Hoặc SUV/Sedan gầm vừa treo êm:** *Toyota Camry Hybrid*, *Lexus ES/NX*, *Volvo XC60* chạy rất đầm, mượt, hầu như không gây say xe.\n\n" +
        "Anh/chị dự trù tầm ngân sách khoảng bao nhiêu để em mở sẵn 2–3 mẫu 3D êm ái nhất cho mình xem ạ?",
      cars: [],
    };
  }

  // 2a15. Family + ride-hailing / service income ("chạy dịch vụ / Grab / cho thuê")
  if (/dịch vụ|grab|chạy thêm|kiếm thêm|cho thuê xe/.test(q)) {
    return {
      reply:
        "Dạ mua xe **vừa phục vụ gia đình vừa chạy dịch vụ kiếm thêm thu nhập** thì bài toán quan trọng nhất là **tiết kiệm nhiên liệu, bền bỉ, chi phí bảo dưỡng thấp và rộng rãi cho khách ngồi sau** ạ!\n" +
        "• Nhóm tối ưu nhất hiện nay là **xe Hybrid** (chạy phố ~4,5L/100km), **xe điện** (sạc cực rẻ, miễn trước bạ), hoặc **MPV/Sedan phổ thông bền bỉ** (Toyota, Hyundai, Kia).\n\n" +
        "Anh/chị dự định đầu tư tầm ngân sách khoảng bao nhiêu (VD: 500–800 triệu hay tầm 1 tỷ) để em chọn đúng vài mẫu thu hồi vốn nhanh nhất cho mình xem nhé?",
      cars: [],
    };
  }

  // 2a16. Buying under company name / VAT deduction
  if (/đứng tên công ty|tên công ty|doanh nghiệp|khấu trừ.*vat|hóa đơn vat|hóa đơn đỏ/.test(q)) {
    return {
      reply:
        "Dạ bên **AutoVerse** xuất **hóa đơn VAT (hóa đơn đỏ)** đầy đủ cho khách hàng doanh nghiệp ạ!\n" +
        "• **Xe dưới 1,6 tỷ đồng:** được khấu trừ toàn bộ thuế VAT đầu vào và tính chi phí khấu hao hợp lệ.\n" +
        "• **Xe trên 1,6 tỷ đồng:** theo quy định thuế hiện hành, phần nguyên giá tương ứng từ 1,6 tỷ trở xuống được khấu trừ VAT & khấu hao (trừ doanh nghiệp kinh doanh vận tải/du lịch/khách sạn được khấu trừ toàn bộ).\n" +
        "• Ngoài ra ngân hàng cũng hỗ trợ **vay doanh nghiệp** với hạn mức và thủ tục rất nhanh.\n\n" +
        "Anh/chị đang dự định lấy xe đứng tên công ty tầm giá nào để em gửi báo giá chi tiết kèm hóa đơn ạ?",
      cars: [],
    };
  }

  // 2a17. Test drive fee & required documents
  if (/lái thử/.test(q) && /mất phí|tốn tiền|miễn phí|giấy tờ|mang.*gì|bằng lái|điều kiện/.test(q)) {
    return {
      reply:
        "Dạ **lái thử tại AutoVerse hoàn toàn MIỄN PHÍ 100%** ạ!\n" +
        "• Anh/chị chỉ cần mang theo **GPLX ô tô (hạng B1/B2 còn hạn)** và **CCCD** để showroom làm thủ tục bảo hiểm lái thử (chỉ mất 2 phút).\n" +
        "• Có chuyên viên ngồi cùng hướng dẫn tính năng xe và lộ trình trải nghiệm cả đường phố lẫn đường thoáng.\n\n" +
        "Anh/chị muốn đặt lịch lái thử mẫu nào và vào khung giờ nào (nhắn kèm SĐT) để em giữ xe sẵn cho mình nhé?",
      cars: [],
    };
  }

  // 2a18. Car parked for a long time / battery care
  if (/để lâu|không chạy|ít chạy|ắc quy|bình điện|hỏng bình|bảo quản xe/.test(q)) {
    return {
      reply:
        "Dạ xe để lâu 2–4 tuần không chạy rất dễ bị **yếu bình ắc quy 12V** và chai nhẹ bề mặt lốp ạ. Anh/chị chỉ cần áp dụng 3 mẹo nhỏ là xe để cả tháng vẫn khỏe ru:\n" +
        "• Nổ máy tại chỗ khoảng **15–20 phút mỗi 7–10 ngày** (hoặc nhờ người nhà chạy 1 vòng ngắn) để sạc lại bình và bôi trơn động cơ.\n" +
        "• Bơm lốp căng hơn mức chuẩn một chút (~0,2 bar) và đậu nơi có mái che, hạn chế kéo phanh tay cơ quá lâu nếu đậu chỗ bằng phẳng.\n" +
        "• Nếu đi công tác dài ngày (> 1 tháng), có thể tháo cọc âm bình ắc quy ra là an toàn tuyệt đối.\n\n" +
        "Anh/chị có cần em tư vấn thêm kinh nghiệm sử dụng hoặc dòng xe nào không ạ?",
      cars: [],
    };
  }

  // 2a19. New car vs Used/lightly-used car advice
  if (/(mới cứng|xe mới).*(xe lướt|xe cũ|qua sử dụng)|(xe lướt|xe cũ|qua sử dụng).*(mới cứng|xe mới)/.test(q) && /nên|kinh tế|hơn|khác|chọn/.test(q)) {
    return {
      reply:
        "Dạ câu hỏi này rất thực tế luôn ạ! Tùy ưu tiên của anh/chị mà mỗi lựa chọn có cái hay riêng:\n" +
        "• **Xe Mới cứng (0 km):** yên tâm tuyệt đối 100%, tự chọn màu & bóc tem, hưởng trọn bảo hành chính hãng 3–5 năm (xe điện miễn 100% trước bạ).\n" +
        "• **Xe Lướt / Qua sử dụng đời cao (1–2 năm):** **cực kỳ kinh tế** vì chủ trước đã chịu phần khấu hao ban đầu (**tiết kiệm 15–25%** so với mua mới), lệ phí trước bạ sang tên chỉ **2%** (thay vì 10%), giúp anh/chị nâng hẳn lên phân khúc xe sang hơn trong cùng tầm tiền!\n\n" +
        "Anh/chị đang thiên về cảm giác **đập hộp xe mới** hay tối ưu tài chính bằng **xe lướt đời cao** ạ?",
      cars: [],
    };
  }

  // 2a20. Cross-country delivery fee (Hà Nội, Đà Nẵng, toàn quốc)
  if (/giao xe|vận chuyển/.test(q) && /hà nội|đà nẵng|toàn quốc|xa|phí.*(nhiêu|bao nhiêu)|tỉnh/.test(q)) {
    return {
      reply:
        "Dạ **AutoVerse** có dịch vụ **giao xe chuyên dụng tận nhà trên toàn quốc** (gồm cả Đà Nẵng, Hà Nội và các tỉnh miền Tây/miền Trung) ạ!\n" +
        "• **Khu vực TP.HCM & lân cận:** miễn phí giao xe tận cửa.\n" +
        "• **Đi Đà Nẵng / Hà Nội / tỉnh xa:** vận chuyển bằng xe lồng chuyên dụng có bảo hiểm 100% (phí tham khảo khoảng **5 – 10 triệu ₫** tùy tuyến, và thường được showroom **hỗ trợ một phần hoặc miễn phí** khi anh/chị chốt xe).\n\n" +
        "Anh/chị đang ở khu vực nào và quan tâm mẫu xe nào để em báo thời gian giao xe chính xác ạ?",
      cars: [],
    };
  }

  // 2a21. Options / features (sunroof, 360 camera, ADAS)
  if (/cửa sổ trời|camera 360|cam 360|adas|cảnh báo điểm mù|phanh tự động|option|trang bị/.test(q) && !currentCar) {
    return {
      reply:
        "Dạ phần lớn các mẫu xe đời mới (2022–2026) tại **AutoVerse** — đặc biệt là các bản cao cấp, xe Hàn (Hyundai/Kia), xe Đức (BMW/Mercedes/Audi/VW/Skoda) và xe Nhật đời mới (Toyota/Lexus/Volvo) — đều có sẵn **Camera 360°, cảm biến quanh xe, gói an toàn chủ động ADAS và nhiều mẫu có cửa sổ trời toàn cảnh** ạ!\n\n" +
        "Anh/chị đang nhắm tầm giá khoảng bao nhiêu để em lọc đúng mấy chiếc **full option** (có đủ camera 360° & cửa sổ trời) cho mình xem nhé?",
      cars: [],
    };
  }

  // 2a22. 5-seat vs 7-seat comparison
  if (/5 chỗ/.test(q) && /7 chỗ/.test(q)) {
    return {
      reply:
        "Dạ so nhanh giữa **xe 5 chỗ** và **xe 7 chỗ** khi đi đường dài để anh/chị dễ quyết:\n" +
        "• **Xe 5 chỗ (SUV/Sedan):** kích thước gọn, đi phố xoay trở dễ, cốp sau sâu và rộng cho hành lý của 4–5 người.\n" +
        "• **Xe 7 chỗ (SUV 7 chỗ / MPV):** cực kỳ linh hoạt — bình thường gập hàng ghế 3 lại có khoang hành lý khổng lồ, còn cuối tuần đi chơi cùng ông bà/bạn bè vẫn chở đủ 6–7 người thoải mái không phải đi 2 xe.\n\n" +
        "Nhà anh/chị thường đi cố định mấy người và hay đi chơi xa mấy lần mỗi năm ạ?",
      cars: [],
    };
  }

  // 2a23. Reverse budget math ("chỉ có 300 triệu tiền mặt thì mua trả góp được xe tầm bao nhiêu?")
  if (/trả góp|vay/.test(q) && /(?:chỉ có|có khoảng|có sẵn|tiền mặt|trả trước)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|triệu|trieu|tr)/.test(q)) {
    const m = q.match(/(?:chỉ có|có khoảng|có sẵn|tiền mặt|trả trước)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|triệu|trieu|tr)/);
    if (m) {
      const n = parseFloat(m[1].replace(",", "."));
      const cash = /tỷ|tỉ/.test(m[2]) ? Math.round(n * 1_000_000_000) : Math.round(n * 1_000_000);
      const maxCar = Math.round((cash / 0.2) / 50_000_000) * 50_000_000;
      const safeCar = Math.round((cash / 0.25) / 50_000_000) * 50_000_000;
      return {
        reply:
          `Dạ với **${formatVnd(cash)} tiền mặt** sẵn có (ngân hàng hỗ trợ vay tối đa 80%, trả trước 20%), anh/chị có thể mua trả góp thoải mái các mẫu xe có giá lăn bánh lên tới khoảng **${formatVnd(maxCar)}**!\n` +
          `• **Mức an toàn, nhẹ áp lực nhất:** chọn xe tầm **${formatVnd(safeCar)}** trở xuống để trả trước ~25% và dư ra một khoản nhỏ cho bảo hiểm thân vỏ & phụ kiện ban đầu.\n\n` +
          `Anh/chị muốn em mở sẵn cửa sổ 3D vài mẫu đẹp trong tầm **${formatVnd(safeCar)}** đổ lại cho mình tham khảo không ạ?`,
        cars: [],
      };
    }
  }

  // 2a24. Comparing 2 brands directly (e.g. "so sánh Toyota và Hyundai xem hãng nào bền hơn")
  const matchedMakesAll = KNOWN_MAKES.filter(
    (m) =>
      q.includes(m.toLowerCase()) ||
      (m === "Mercedes-Benz" && /\bmerc\b|mercedes/.test(q)) ||
      (m === "Volkswagen" && /\bvw\b|volkswagen/.test(q))
  );
  if (matchedMakesAll.length >= 2 && /so sánh|bền hơn|nên chọn|hơn|khác nhau/.test(q)) {
    const brandProfiles: Record<string, string> = {
      Toyota: "cực kỳ bền bỉ, tiết kiệm xăng (đặc biệt bản Hybrid), giữ giá tốt nhất thị trường",
      Hyundai: "thiết kế trẻ trung hiện đại, ngập tràn option tiện nghi và mức giá rất dễ tiếp cận",
      Honda: "cảm giác lái thể thao, vô-lăng thật tay, động cơ bền và tiết kiệm",
      Mazda: "ngoại hình lịch lãm, nội thất sang trọng vượt tầm tiền",
      BMW: "cảm giác lái thể thao đỉnh cao, khung gầm sắc nét, hướng về người cầm lái",
      "Mercedes-Benz": "nội thất xa hoa, êm ái sang trọng bậc nhất, hình ảnh đẳng cấp",
      Audi: "thiết kế công nghệ tinh tế, dẫn động quattro bám đường xuất sắc",
      Lexus: "êm ái, cách âm đỉnh cao, bền bỉ chuẩn Nhật và chi phí bảo dưỡng nhẹ hơn xe Đức",
      Volvo: "an toàn hàng đầu thế giới, thiết kế Bắc Âu tối giản tinh tế, mạnh về Hybrid",
      Volkswagen: "khung gầm Đức cực đầm chắc, cách âm tốt, đi cao tốc rất tự tin",
      Porsche: "hiệu năng thể thao chuẩn đường đua nhưng vẫn dùng hàng ngày rất ổn định",
    };
    const [b1, b2] = matchedMakesAll;
    return {
      reply:
        `Dạ em so nhanh 2 hãng **${b1}** và **${b2}** theo phản hồi thực tế của khách tại showroom:\n` +
        `• **${b1}:** ${brandProfiles[b1] ?? "thiết kế ấn tượng, vận hành ổn định và được nhiều khách Việt tin chọn"}.\n` +
        `• **${b2}:** ${brandProfiles[b2] ?? "trang bị hiện đại, trải nghiệm lái tốt và nhiều mẫu 3D đa dạng"}.\n\n` +
        `Tóm lại nếu anh/chị ưu tiên thế mạnh của **${b1}** thì chọn ${b1}, còn thích phong cách của **${b2}** thì ${b2} rất đáng tiền ạ! Anh/chị đang nhắm tầm tài chính khoảng bao nhiêu để em so trực tiếp 2 mẫu cụ thể của 2 hãng này luôn nhé?`,
      cars: [],
    };
  }

  // 2b0. Extended 20-topic real-world Vietnamese automotive sales knowledge base
  const extReply = matchExtendedSalesTopic(q);
  if (extReply) {
    return { reply: extReply, cars: [] };
  }

  // 2c. Brand catalog inquiry ("bên cửa hàng mình có những hãng xe nào, tư vấn hãng xe phổ thông...")
  if (/hãng xe|thương hiệu|những hãng|các hãng|hãng nào|dòng phổ thông|hãng phổ thông/.test(q) && !detectMake(q)) {
    const grouped = await db.car.groupBy({
      by: ["make"],
      where: { status: "PUBLISHED" },
      _count: { _all: true },
      _min: { priceVnd: true },
      orderBy: { _count: { make: "desc" } },
    });

    const mainstreamSet = new Set(["Toyota", "Hyundai", "Honda", "Mazda", "Kia", "Ford", "Volkswagen", "Skoda", "Subaru", "Wuling", "VinFast"]);
    const supercarSet = new Set(["Lamborghini", "Ferrari", "Porsche", "McLaren", "Aston Martin", "Acura", "Rolls-Royce", "Bentley"]);

    const mainstream = grouped.filter((g) => mainstreamSet.has(g.make));
    const supercars = grouped.filter((g) => supercarSet.has(g.make));
    const luxury = grouped.filter((g) => !mainstreamSet.has(g.make) && !supercarSet.has(g.make));

    const fmtList = (list: typeof grouped) =>
      list.map((g) => `**${g.make}** (${g._count._all} xe)`).join(", ");

    if (/phổ thông|bình dân|dễ nuôi|giá mềm/.test(q)) {
      const notes: Record<string, string> = {
        Toyota: "bền bỉ, giữ giá, nhiều mẫu Hybrid tiết kiệm xăng",
        Hyundai: "thiết kế trẻ trung, nhiều option tiện nghi, giá rất dễ tiếp cận",
        Volkswagen: "khung gầm Đức đầm chắc, cách âm tốt, đi cao tốc rất sướng",
        Skoda: "xe châu Âu thực dụng, khoang rộng rãi, công nghệ chung tập đoàn VW",
        Honda: "cảm giác lái thể thao, máy bền, tiết kiệm nhiên liệu",
        Mazda: "ngoại hình lịch lãm, nội thất đẹp vượt tầm giá",
        Kia: "rộng rãi cho gia đình, trang bị phong phú",
        Ford: "khung gầm cứng cáp, mạnh mẽ (đặc biệt dòng bán tải/SUV)",
        Subaru: "dẫn động 4 bánh AWD an toàn, lái chắc tay",
        Wuling: "xe điện mini nhỏ gọn đi phố cực tiết kiệm (~360 triệu)",
      };
      const detailLines = mainstream
        .slice(0, 6)
        .map((g) => `• **${g.make}** (${g._count._all} mẫu, từ ${formatVnd(g._min.priceVnd ?? 0)}): ${notes[g.make] ?? "dễ sử dụng, chi phí bảo dưỡng hợp lý"}.`)
        .join("\n");
      return {
        reply:
          `Dạ hiện tại **AutoVerse** đang có **${grouped.length} hãng xe** (đủ từ phổ thông, xe sang đến siêu xe). Riêng nhóm **xe phổ thông** dễ nuôi, bền bỉ bên em đang có sẵn:\n\n` +
          `${detailLines}\n\n` +
          `Anh/chị đang ấn tượng với hãng nào nhất (VD: thích bền bỉ như **Toyota**, nhiều option như **Hyundai**, hay chất lái đầm chắc châu Âu như **Volkswagen / Skoda**) và tầm ngân sách khoảng bao nhiêu để em lọc vài mẫu đẹp cho mình xem ạ?`,
        cars: [],
      };
    }

    if (/xe sang|hạng sang|cao cấp/.test(q)) {
      return {
        reply:
          `Dạ ở phân khúc **xe sang**, showroom em đang có sẵn **${luxury.length} hãng**:\n` +
          `• ${fmtList(luxury)}\n\n` +
          `Ngoài ra bên em còn có ${mainstream.length} hãng phổ thông và ${supercars.length} hãng siêu xe. Anh/chị đang thích chất lái thể thao của **BMW / Audi**, êm ái sang trọng của **Mercedes-Benz / Lexus**, hay an toàn Bắc Âu như **Volvo** ạ?`,
        cars: [],
      };
    }

    return {
      reply:
        `Dạ hiện tại **AutoVerse** đang có **206 mẫu xe** thuộc **${grouped.length} hãng xe**, chia thành 3 nhóm chính:\n` +
        `• **Phổ thông:** ${fmtList(mainstream)}\n` +
        `• **Xe sang:** ${fmtList(luxury)}\n` +
        `• **Siêu xe & Thể thao:** ${fmtList(supercars)}\n\n` +
        `Anh/chị đang muốn em tư vấn kỹ hơn nhóm **phổ thông**, **xe sang**, hay **siêu xe** ạ?`,
      cars: [],
    };
  }

  // (A0) Practicality / trade-off questions ("siêu xe đi với gia đình được không?", "bán tải đi phố được không?")
  if (/siêu xe|lambo|ferrari|mclaren|coupe|2 chỗ/.test(q) && /gia đình|chở.*(con|vợ|người)|đông người|đi xa|đi chơi xa/.test(q)) {
    return {
      reply:
        "Dạ nói thật với anh/chị thì **siêu xe đa phần chỉ có 2 chỗ ngồi**, cốp rất nhỏ và gầm thấp nên **đi với gia đình (nhất là có thêm người thân hoặc hành lý) sẽ khá bất tiện** ạ!\n\n" +
        "Nếu anh/chị vẫn thích phong cách thể thao, máy mạnh nhưng đi gia đình 4–5 người thoải mái, mình có thể cân nhắc các phương án hợp lý hơn nhiều như **Siêu SUV (Lamborghini Urus)**, **SUV thể thao (BMW X5, Porsche Macan, Volvo XC60)** hoặc **Sedan/Touring hiệu năng cao (BMW M3 Touring, Audi RS 6 Avant)**.\n\n" +
        "Anh/chị có muốn cân nhắc sang nhóm **SUV/Sedan thể thao 4–5 chỗ** đó không ạ?",
      cars: [],
    };
  }

  if (/bán tải|pickup|hilux|ranger|ram/.test(q) && /gia đình|đi phố|nội thành|êm không|được không/.test(q) && isAdvisoryQuestion) {
    return {
      reply:
        "Dạ **xe bán tải** thì gầm cao, lội nước và chở đồ cực khỏe, nhưng chiều dài khoảng 5,3m nên đi phố đông hoặc quay đầu trong hẻm nhỏ sẽ hơi cồng kềnh, và hàng ghế sau hơi đứng hơn so với SUV nếu đi đường dài cùng gia đình ạ.\n\n" +
        "Nếu anh/chị chủ yếu chở gia đình đi êm ái hằng ngày thì **SUV 5–7 chỗ hoặc MPV** sẽ dễ chịu hơn nhiều. Anh/chị có muốn cân nhắc phương án SUV thay vì bán tải không ạ?",
      cars: [],
    };
  }

  // (A) Supercars on Vietnamese streets
  if (/siêu xe|lambo|ferrari|porsche|mclaren/.test(q) && /đường phố|đường việt nam|việt nam|đi được không|cạ gầm|gờ giảm tốc|hầm|ổ gà/.test(q)) {
    return {
      reply:
        "Dạ câu này nhiều anh/chị mê siêu xe ở Sài Gòn và Hà Nội hỏi em suốt luôn ạ! Thật ra siêu xe **vẫn đi phố Việt Nam được bình thường**, nhưng anh/chị cần biết trước 2 thực tế:\n" +
        "• Hầu hết siêu xe đời mới đều có nút **nâng gầm trước (Front-Axle Lift)** thêm 3–4 cm nên qua gờ giảm tốc hay xuống hầm chung cư vẫn ổn, chỉ cần đi chéo nhẹ góc cua.\n" +
        "• Điểm hơi bất tiện duy nhất là giờ cao điểm kẹt xe máy V8/V10/V12 tỏa nhiệt khá nóng, nên nhiều khách bên em chơi siêu xe gầm thấp để đi dạo cuối tuần/sự kiện, còn đi hàng ngày thì chọn **Siêu SUV như Lamborghini Urus**.\n\n" +
        "Anh/chị đang nhắm mua để trải nghiệm cuối tuần hay muốn một chiếc vừa bốc vừa đi hàng ngày thoải mái ạ?",
      cars: [],
    };
  }

  // (B) Bad roads, traffic jams, scratches, wear & tear in Vietnam
  if (/đường.*(xấu|hư|ổ gà)|kẹt xe|tắc đường|trầy sơn|xước sơn|dễ hỏng|dễ hư|va quẹt/.test(q)) {
    return {
      reply:
        "Dạ nỗi lo này rất thực tế luôn ạ — đường phố Việt Nam đông xe máy với nhiều đoạn gồ ghề nên ai mua xe lần đầu cũng ngại trầy sơn hay xót gầm. Kinh nghiệm của khách bên em chỉ cần làm đúng 3 việc là đi cực kỳ nhàn:\n" +
        "• **Dán PPF bảo vệ sơn** (tối thiểu ở cản trước, gương và 4 cánh cửa): quẹt nhẹ xe máy ra nắng là tự phục hồi, kèm thêm **bảo hiểm thân vỏ 2 chiều** thì lỡ xước cũng không tốn tiền túi.\n" +
        "• **Chọn gầm cao (180–210mm)** và lốp dày một chút nếu anh/chị hay đi đường xấu, vừa êm vừa không lo cạ gầm.\n" +
        "• **Chạy kẹt xe nhiều** thì xe đời mới tản nhiệt tốt không sợ hỏng máy đâu ạ, chỉ cần thay nhớt sớm hơn chút (mỗi 5.000–7.000 km) là bền 10 năm vẫn êm.\n\n" +
        "Anh/chị thường đi cung đường nào nhiều (nội thành hay hay đi tỉnh) và tầm tài chính khoảng bao nhiêu để em tư vấn hướng chọn dòng xe hợp nhất cho mình ạ?",
      cars: [],
    };
  }

  // (C) Rainy season / flooding / water wading in Saigon
  if (/ngập nước|mùa mưa|lội nước|mưa ngập/.test(q) && !/xe cũ|qua sử dụng|tua/.test(q)) {
    return {
      reply:
        "Dạ ở Sài Gòn mùa mưa triều cường thì chọn đúng kiểu xe đi mới yên tâm được ạ! Có 2 hướng rất an toàn cho mình:\n" +
        "• **Xe điện (EV):** Pin chuẩn chống nước **IP67/IP68**, không có cổ hút gió như xe xăng nên đi qua đoạn ngập vừa không bị thủy kích động cơ.\n" +
        "• **SUV gầm cao hoặc Bán tải:** Khoảng sáng gầm 210–250mm, lội nước tốt hơn hẳn xe gầm thấp.\n\n" +
        "Anh/chị thích cảm giác lái êm ái kiểu **SUV/xe điện** hay mạnh mẽ kiểu **Bán tải** ạ? Nếu anh/chị chốt hướng nào thì em lọc đúng vài mẫu đẹp để mình xem nhé!",
      cars: [],
    };
  }

  // (D) Used car fears: flood damage, accidents, odometer rollback
  if (/thủy kích|đâm đụng|tai nạn|tua đồng hồ|tua odo|có uy tín|check hãng|lừa đảo|xe cũ có tốt/.test(q)) {
    return {
      reply:
        "Dạ mua xe qua sử dụng ai cũng sợ nhất 3 chuyện đó — em nói thật là anh/chị hỏi kỹ vậy là quá chuẩn ạ!\n" +
        "Bên **AutoVerse** tụi em cam kết bằng **văn bản hợp đồng (3 KHÔNG)**: Không đâm đụng khung gầm, Không thủy kích/ngập nước, Không tua odo. Trước khi cọc, anh/chị cứ mang xe ra **hãng chính hãng hoặc dẫn thợ quen tới kiểm tra thoải mái**, sai cam kết bên em hoàn tiền 100%.\n\n" +
        "Anh/chị đang cân nhắc mua xe lướt tầm khoảng bao nhiêu tiền và thích dòng nào để lúc nào chốt nhu cầu em lọc mấy chiếc odo thấp đẹp nhất cho mình xem ạ?",
      cars: [],
    };
  }

  // (E) EV concerns: range anxiety, charging, battery life
  if (/xe điện|ô tô điện|\bev\b/.test(q) && /hết pin|sạc|chai pin|bền không|ổn không|an toàn|nên mua/.test(q)) {
    return {
      reply:
        "Dạ xe điện bây giờ tiện hơn hồi mới ra nhiều rồi anh/chị ạ. Một lần sạc đầy đi được **400–550 km** (đi phố cả tuần mới cần sạc 1 lần), sạc nhanh 20–80% tầm 30 phút, pin bảo hành 8–10 năm và chuẩn chống nước IP67/IP68. Chưa kể xe điện mới còn được **miễn 100% lệ phí trước bạ**, chi phí sạc rẻ bằng khoảng 1/3 tiền xăng.\n\n" +
        "Nhà anh/chị có chỗ đậu xe tiện sạc hoặc gần trạm sạc không ạ? Nếu anh/chị thấy hợp với xe điện thì nói em, em gửi vài mẫu xe điện đẹp nhất bên showroom cho mình tham khảo!",
      cars: [],
    };
  }

  // (F) Hybrid concerns: plug-in vs self-charging, battery durability
  if (/hybrid|phev|hev/.test(q) && /cắm sạc|sạc|bền|hỏng|ưu điểm|nhược điểm|nên mua|khác gì/.test(q)) {
    return {
      reply:
        "Dạ xe **Hybrid** đi phố Việt Nam rất sướng anh/chị ạ! Loại **HEV tự sạc** (như Toyota/Lexus/Hyundai Hybrid) thì anh/chị **không cần cắm sạc gì cả**, cứ đổ xăng đi bình thường, lúc kẹt xe chạy bằng mô-tơ điện êm ru và tiết kiệm **35–45% xăng**. Còn loại **PHEV** thì cắm sạc ở nhà được để đi làm hàng ngày thuần điện 60–90 km.\n\n" +
        "Anh/chị đang nghiêng về dòng Hybrid tự sạc cho tiện hay thích PHEV ạ?",
      cars: [],
    };
  }

  // (G) Monthly maintenance / running cost
  if (/nuôi xe|chi phí.*(tháng|năm|bảo dưỡng)|tốn.*(tiền|nhiều)|bảo dưỡng.*(đắt|mắc|bao nhiêu)/.test(q)) {
    return {
      reply:
        "Dạ em tính sát thực tế tại TP.HCM (gồm gửi xe, xăng/điện, bảo dưỡng định kỳ & bảo hiểm thân vỏ chia đều theo tháng) để anh/chị dễ hình dung:\n" +
        "• **Xe phổ thông (Toyota, Hyundai, Mazda, Honda, VW):** khoảng **5 – 8 triệu/tháng**.\n" +
        "• **Xe điện / Hybrid:** tiết kiệm hơn khoảng **30–40%** tiền nhiên liệu.\n" +
        "• **Xe sang Đức (BMW, Mercedes-Benz, Audi, Volvo):** khoảng **12 – 20 triệu/tháng**, đổi lại cách âm, độ đầm và an toàn vượt trội.\n\n" +
        "Mức chi phí nuôi xe khoảng bao nhiêu mỗi tháng thì anh/chị thấy thoải mái nhất ạ?",
      cars: [],
    };
  }

  // (H) First-time driver / new license / women driving easily (avoid matching "bảo dưỡng lần đầu")
  if (/mới.*(lấy bằng|lái|chạy)|lái.*lần đầu|mua xe.*lần đầu|nữ (chạy|lái)|dễ lái|tập lái/.test(q)) {
    return {
      reply:
        "Dạ chúc mừng anh/chị chuẩn bị đón chiếc xe đầu tiên ạ! Với người mới lái, mình cứ ưu tiên xe **số tự động gọn gàng, tầm nhìn thoáng, có sẵn camera 360° & cảm biến quanh xe** — đảm bảo chạy 1–2 tuần là quen tay, lùi chuồng tự tin ngay.\n\n" +
        "Anh/chị dự định ngân sách cho chiếc xe đầu tiên khoảng bao nhiêu (ví dụ dưới 1 tỷ hay tầm 1–1,5 tỷ) để em chọn đúng phân khúc rồi gửi vài mẫu dễ lái nhất cho mình nhé?",
      cars: [],
    };
  }

  // (I) Price negotiation / discounts / promotions / accessories
  if (/giảm giá|bớt không|thương lượng|khuyến mãi|ưu đãi|tặng.*(phụ kiện|gì)|giá tốt hơn/.test(q)) {
    return {
      reply:
        "Dạ giá hiển thị trên website là giá lăn bánh chuẩn tại TP.HCM, còn khi anh/chị **ghé showroom xem xe thực tế hoặc chốt cọc trong tháng này**, em Minh Anh sẽ trực tiếp xin quản lý **ưu đãi thêm tiền mặt** kèm gói quà tặng showroom:\n" +
        "• Phim cách nhiệt cao cấp toàn xe & thảm sàn thiết kế riêng.\n" +
        "• Gói phủ Ceramic bảo vệ sơn hoặc hỗ trợ chi phí dán PPF.\n" +
        "• Hỗ trợ thủ tục đăng ký, bấm biển trọn gói không mất công đi lại.\n\n" +
        "Anh/chị đang nhắm mẫu nào rồi, nhắn em **tên xe + SĐT** để em gửi bảng giá nét nhất (giá chốt tốt hơn trên web) cho mình nhé!",
      cars: currentCar ? [toSuggested(currentCar)] : [],
    };
  }

  // (J) Warranty, delivery, paperwork
  if (/bảo hành|giao xe tận nhà|vận chuyển|sang tên|thủ tục|giấy tờ/.test(q)) {
    return {
      reply:
        "Dạ về hậu mãi và thủ tục tại **AutoVerse**, anh/chị hoàn toàn yên tâm ạ:\n" +
        "• **Bảo hành:** Xe mới bảo hành chính hãng 3–5 năm (xe điện pin 8–10 năm); xe qua sử dụng được showroom bảo hành động cơ & hộp số 12 tháng.\n" +
        "• **Thủ tục sang tên / đăng ký:** Bên em lo trọn gói từ A–Z (rút hồ sơ, đóng thuế, bấm biển), anh/chị không cần tốn thời gian chờ đợi.\n" +
        "• **Giao xe tận nhà:** Hỗ trợ giao xe chuyên dụng tận cửa trên toàn quốc (có nhân viên bàn giao hướng dẫn sử dụng chi tiết).\n\n" +
        "Anh/chị đang ở TP.HCM hay tỉnh khác để em tư vấn đúng mức phí biển số & thời gian giao xe ạ?",
      cars: [],
    };
  }

  // (K) Feng shui / choosing car color by birth date/year OR element
  const birth = extractBirthDate(message);
  if (birth) {
    const fs = getFengShuiByYear(birth.year);
    const earlyYearNote =
      birth.month && birth.month <= 2
        ? `\n*(Lưu ý nhỏ: vì anh/chị sinh vào tháng ${birth.month}, nếu ngày sinh trước Tết Âm lịch thì năm tuổi có thể tính theo năm ${birth.year - 1} ạ!)*`
        : "";
    const dateLabel = birth.day && birth.month ? `${birth.day}/${birth.month}/${birth.year}` : `năm ${birth.year}`;
    return {
      reply:
        `Dạ theo ngày sinh **${dateLabel}**, anh/chị tuổi **${fs.canChi}**, thuộc **Mệnh ${fs.menh}** ạ! Em gửi gợi ý chọn màu xe chuẩn phong thủy cho mình:${earlyYearNote}\n\n` +
        `• **Màu tương sinh (tốt nhất):** ${fs.tuongSinh}.\n` +
        `• **Màu tương hợp (bản mệnh):** ${fs.tuongHop}.\n` +
        `• **Màu nên hạn chế:** ${fs.nenTranh}.\n\n` +
        `Ở các xe có dấu **360°**, anh/chị có thể bấm trực tiếp vào **bảng màu sơn** dưới khung 3D để xem màu hợp **Mệnh ${fs.menh}** lên dáng xe thực tế đẹp thế nào nhé! Anh/chị đang nhắm tầm giá hay hãng xe nào để em lọc vài mẫu đẹp hợp tuổi cho mình ạ?`,
      cars: currentCar ? [toSuggested(currentCar)] : [],
    };
  }

  if (/phong thủy|mệnh (kim|mộc|thủy|hỏa|thổ)|hợp màu|chọn màu/.test(q)) {
    return {
      reply:
        "Dạ chọn màu xe hợp mệnh đi cho yên tâm và hanh thông là điều rất nhiều khách bên em quan tâm ạ! Em gợi ý nhanh:\n" +
        "• **Mệnh Kim:** Trắng, Bạc, Xám, Vàng cát.\n" +
        "• **Mệnh Mộc:** Xanh lá, Đen, Xanh dương đậm.\n" +
        "• **Mệnh Thủy:** Đen, Xanh dương, Trắng, Bạc.\n" +
        "• **Mệnh Hỏa:** Đỏ, Cam, Xanh rêu.\n" +
        "• **Mệnh Thổ:** Nâu, Vàng, Đỏ, Cam.\n\n" +
        "Anh/chị chỉ cần nhắn **ngày tháng năm sinh** (VD: *15/08/1995* hoặc *sinh năm 1998*), em tra chính xác tuổi Can Chi, bản mệnh và gợi ý màu xe tương sinh tốt nhất cho mình ngay ạ!",
      cars: [],
    };
  }

  // 3. Test-drive / showroom visit intent (without phone yet)
  if (/lái thử|xem xe trực tiếp|địa chỉ|showroom ở đâu|đặt lịch/.test(q)) {
    const carText = currentCar
      ? `chiếc **${currentCar.make} ${currentCar.model} (${currentCar.year})**`
      : "mẫu xe anh/chị ưng ý";
    return {
      reply:
        `Dạ showroom **AutoVerse** mở cửa từ 8h00 – 20h00 tất cả các ngày trong tuần và hỗ trợ **lái thử miễn phí** ${carText} ạ!\n\n` +
        `Anh/chị chỉ cần nhắn lại **số điện thoại** ngay tại đây, em sẽ giữ xe sẵn và sắp xếp lịch đẹp nhất cho mình ngay ạ.`,
      cars: currentCar ? [toSuggested(currentCar)] : [],
    };
  }

  // 4. Installment / financing calculation
  if (/trả góp|vay ngân hàng|trả trước|góp mỗi tháng|góp hàng tháng|lãi suất/.test(q)) {
    if (currentCar) {
      return { reply: formatInstallmentPlan(currentCar), cars: [] };
    }
    const make = detectMake(q);
    if (make) {
      const car = await db.car.findFirst({
        where: { status: "PUBLISHED", make },
        orderBy: [{ year: "desc" }],
        select: CAR_SELECT,
      });
      if (car) return { reply: formatInstallmentPlan(car), cars: [toSuggested(car)] };
    }
    return {
      reply:
        "Dạ bên em liên kết nhiều ngân hàng hỗ trợ vay tới **80% giá trị xe**, thời hạn **5–8 năm**, lãi suất ưu đãi từ **~8,5%/năm** (trả trước chỉ từ 20%).\n\n" +
        "Anh/chị đang quan tâm mẫu xe nào (hoặc mở trực tiếp trang xe đó rồi nhắn lại *\"tính trả góp\"*), em tính chi tiết số tiền trả trước và góp hàng tháng cho mình ngay nhé!",
      cars: [],
    };
  }

  // 5. Questions about the CURRENT car on screen ("xe này...", "con này...", "chiếc này...")
  if (currentCar && /xe này|con này|chiếc này|mẫu này|em này|đáng mua|ưu điểm|nhược điểm|thuế|lăn bánh/.test(q)) {
    const pricing = getVietnamTaxBreakdown(currentCar.priceVnd, currentCar);
    const condLabel = currentCar.condition === "NEW" ? "xe **Mới cứng (0 km)**" : `xe **Đã qua sử dụng (${formatKm(currentCar.mileageKm)})**, giấy tờ pháp lý đầy đủ`;
    return {
      reply:
        `Dạ về chiếc **${currentCar.make} ${currentCar.model} (${currentCar.year})** anh/chị đang xem:\n` +
        `• **Tình trạng:** ${condLabel}, kiểu dáng **${LABELS[currentCar.bodyType]}**, động cơ **${LABELS[currentCar.fuel]}**, hộp số **${LABELS[currentCar.transmission]}**.\n` +
        `• **Giá lăn bánh TP.HCM:** **${formatVnd(currentCar.priceVnd)}** (trước bạ ${Math.round(pricing.regTaxRateHcm * 100)}%, thuế NK: ${pricing.importTaxNote}; lăn bánh Hà Nội: **${formatVnd(pricing.showroomHanoiVnd)}**).\n` +
        `• **Điểm nổi bật:** ${currentCar.description || "Thiết kế sang trọng, vận hành ổn định."}\n\n` +
        `Anh/chị có muốn em **tính thử trả góp** cho chiếc này hay **đặt lịch lái thử** trực tiếp tại showroom không ạ?`,
      cars: [],
    };
  }

  // 6. Tax / rolling price general FAQ
  if (/thuế|lăn bánh|trước bạ|phí biển/.test(q) && !detectMake(q)) {
    return {
      reply:
        "Dạ tất cả giá hiển thị tại **AutoVerse** đều đã là **giá lăn bánh showroom tại TP.HCM** rồi ạ, bao gồm:\n" +
        "• Thuế nhập khẩu, thuế TTĐB và VAT 10% (đã tính trong giá niêm yết).\n" +
        "• Lệ phí trước bạ (**10%** cho xe mới, **2%** cho xe qua sử dụng; **miễn 0%** cho xe thuần điện mới).\n" +
        "• Phí cấp biển số & đăng kiểm.\n\n" +
        "Anh/chị đang ngắm tầm tiền bao nhiêu để em lọc vài mẫu giá lăn bánh đẹp nhất cho mình ạ?",
      cars: [],
    };
  }

  // 7. Consultative multi-turn discovery: combine user's messages across recent turns so we remember
  // what they already told us, and ONLY show car cards once they narrow down criteria or ask to see models!
  const recentUserText = [
    ...history.filter((h) => h.role === "user").slice(-3).map((h) => h.text),
    message,
  ]
    .join(" ")
    .toLowerCase()
    .normalize("NFC");

  const where: Record<string, unknown> = { status: "PUBLISHED" };
  let pitchReason = "";
  let criteriaCount = 0;

  // Collect ALL lifestyle/need clauses (not mutually exclusive if/else!) so 2-clause questions are fully understood
  const needs: string[] = [];
  const hasFamily = /gia đình|chở vợ con|7 chỗ|rộng rãi|đông người/.test(recentUserText);
  const hasSolo = /đi\s*(1|một)\s*mình|chạy\s*(1|một)\s*mình|cá nhân|lái\s*một\s*mình|đi\s*riêng/.test(recentUserText);
  const hasCity = /đi phố|tiết kiệm|đi làm|nhỏ gọn|đô thị/.test(recentUserText);
  const hasVip = /chở sếp|đối tác|ngoại giao|chủ tịch|doanh nhân|sang trọng/.test(recentUserText);
  const hasOffroad = /phượt|địa hình|offroad|công trình|chở hàng/.test(recentUserText);

  if (hasFamily) {
    where.bodyType = hasSolo ? { in: ["SUV", "SEDAN"] } : { in: ["SUV", "MPV"] };
    needs.push("chở gia đình rộng rãi, êm ái");
    criteriaCount++;
  }
  if (hasSolo) {
    if (!hasFamily) where.bodyType = { in: ["SEDAN", "COUPE", "SUV"] };
    needs.push("lâu lâu đi một mình gọn gàng, lái thích tay");
    criteriaCount++;
  }
  if (hasCity) {
    if (!where.fuel) where.fuel = { in: ["HYBRID", "ELECTRIC", "GASOLINE"] };
    if (!where.bodyType) where.bodyType = { in: ["SEDAN", "HATCHBACK", "SUV"] };
    needs.push("đi phố linh hoạt, tiết kiệm nhiên liệu");
    criteriaCount++;
  }
  if (hasVip) {
    where.priceVnd = { gte: BigInt(2_500_000_000) };
    if (!where.bodyType) where.bodyType = { in: ["SEDAN", "SUV", "MPV"] };
    needs.push("sang trọng để tiếp đối tác/công việc");
    criteriaCount++;
  }
  if (hasOffroad) {
    where.bodyType = { in: ["PICKUP", "SUV"] };
    needs.push("gầm cao đi đường trường & địa hình");
    criteriaCount++;
  }
  pitchReason = needs.join(" kết hợp ");

  // Explicit condition
  let hasCondition = false;
  if (/mới cứng|xe mới|chưa lăn bánh|\bnew\b/.test(recentUserText)) { where.condition = "NEW"; hasCondition = true; criteriaCount++; }
  else if (/qua sử dụng|xe cũ|xe lướt|\bused\b/.test(recentUserText)) { where.condition = "USED"; hasCondition = true; criteriaCount++; }

  // Explicit fuel
  let hasFuel = false;
  if (/xe điện|thuần điện|\bev\b|electric/.test(recentUserText)) { where.fuel = "ELECTRIC"; hasFuel = true; criteriaCount++; }
  else if (/hybrid|xăng lai điện|phev|hev/.test(recentUserText)) { where.fuel = "HYBRID"; hasFuel = true; criteriaCount++; }
  else if (/máy dầu|diesel/.test(recentUserText)) { where.fuel = "DIESEL"; hasFuel = true; criteriaCount++; }
  else if (/máy xăng|chạy xăng/.test(recentUserText)) { where.fuel = "GASOLINE"; hasFuel = true; criteriaCount++; }

  // Explicit body type
  let hasBody = Boolean(pitchReason);
  if (/\bsuv\b|gầm cao/.test(recentUserText)) { where.bodyType = "SUV"; hasBody = true; criteriaCount++; }
  else if (/sedan/.test(recentUserText)) { where.bodyType = "SEDAN"; hasBody = true; criteriaCount++; }
  else if (/bán tải|pickup/.test(recentUserText)) { where.bodyType = "PICKUP"; hasBody = true; criteriaCount++; }
  else if (/siêu xe|coupe|thể thao|hypercar|supercar/.test(recentUserText)) {
    where.bodyType = "COUPE";
    pitchReason = "cảm giác lái phấn khích và ngoại hình thể thao";
    hasBody = true;
    criteriaCount++;
  } else if (/mpv|đa dụng/.test(recentUserText)) { where.bodyType = "MPV"; hasBody = true; criteriaCount++; }
  else if (/hatchback/.test(recentUserText)) { where.bodyType = "HATCHBACK"; hasBody = true; criteriaCount++; }

  // Budget parsing ("dưới 2 tỷ", "tầm 1-2 tỷ", "từ 1 tỷ", "800 triệu")
  const parseAmount = (numStr: string, unit: string) => {
    const n = parseFloat(numStr.replace(",", "."));
    if (!Number.isFinite(n)) return null;
    return /tỷ|tỉ|ty|ti/.test(unit) ? Math.round(n * 1_000_000_000) : Math.round(n * 1_000_000);
  };
  const rangeMatch = recentUserText.match(/(\d+(?:[.,]\d+)?)\s*(?:đến|-|~)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|ty|ti|triệu|trieu|tr)/);
  const underMatch = recentUserText.match(/(?:dưới|tối đa|<=?)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|ty|ti|triệu|trieu|tr)/);
  const aroundMatch = recentUserText.match(/(?:tầm|khoảng|cỡ)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|ty|ti|triệu|trieu|tr)/);
  const overMatch = recentUserText.match(/(?:trên|từ|>=?)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|ty|ti|triệu|trieu|tr)/);
  const priceFilter: Record<string, bigint> = {};
  if (rangeMatch) {
    const lo = parseAmount(rangeMatch[1], rangeMatch[3]);
    const hi = parseAmount(rangeMatch[2], rangeMatch[3]);
    if (lo) priceFilter.gte = BigInt(lo);
    if (hi) priceFilter.lte = BigInt(hi);
  } else {
    if (underMatch) {
      const v = parseAmount(underMatch[1], underMatch[2]);
      if (v) priceFilter.lte = BigInt(v);
    } else if (aroundMatch) {
      const v = parseAmount(aroundMatch[1], aroundMatch[2]);
      if (v) {
        priceFilter.gte = BigInt(Math.round(v * 0.75));
        priceFilter.lte = BigInt(Math.round(v * 1.25));
      }
    }
    if (overMatch) {
      const v = parseAmount(overMatch[1], overMatch[2]);
      if (v) priceFilter.gte = BigInt(v);
    }
  }
  const hasBudget = Object.keys(priceFilter).length > 0;
  if (hasBudget) { where.priceVnd = priceFilter; criteriaCount++; }

  const matchedMake = detectMake(recentUserText);
  if (matchedMake) { where.make = matchedMake; criteriaCount++; }

  // Check if user directly named a specific car model in THIS message (e.g. "Camry", "Urus", "Teramont", "Tucson", "911")
  // Require token length >= 3 (or exact known short model codes) AND whole-word match against car.model so
  // Vietnamese syllables like "ra", "bi", "ba" NEVER falsely match English words like "Trailhunter", "Combi", "Sportback"!
  const SHORT_MODEL_CODES = new Set(["x1", "x3", "x5", "x6", "q3", "q5", "q8", "r8", "s5", "m3", "m4", "m5", "es", "gx", "lc", "lx", "nx", "k5"]);
  const STOP_WORDS = /^(xe|cho|tôi|em|anh|chị|tư|vấn|tìm|mua|xem|giá|bao|nhiêu|có|không|nào|mẫu|3d|với|của|giúp|mình|nên|chọn|hay|so|sánh|muốn|đang|thích|tầm|khoảng|đi|được|quá|nhé|nhỉ|lắm|thế|sao|rồi|chưa|bạn|ơi|suv|sedan|mpv|coupe|hatchback|pickup|hybrid|electric|điện|xăng|dầu|mới|cứng|lướt|cũ|dưới|trên|tỷ|tỉ|triệu|vài|những|gợi|chiếc|chi|tiết|phổ|thông|sang|siêu|gia|đình|phố|hãng|nhất|cần|làm|khi|nếu|còn|nhiều|rất|một|hai|lớn|tuổi|bảo|hiểm|dưỡng|đăng|kiểm|biển|tỉnh|nhập|khẩu|lắp|ráp|hộp|trả|góp|vay|màu|bán|lại|dịch|vụ|cửa|sổ|trời|cao|cấp|đời|kinh|tế|camera|tốc)$/;
  const tokens = q
    .replace(/[?,!.()]/g, " ")
    .split(/\s+/)
    .filter((t) => (t.length >= 3 || SHORT_MODEL_CODES.has(t)) && !STOP_WORDS.test(t));

  const GENERIC_TRIM_WORDS = new Set([
    "hev", "phev", "hybrid", "ev", "luxury", "sport", "sportline", "line", "plus", "limited", "edition",
    "awd", "rwd", "fwd", "4wd", "4x4", "4matic", "quattro", "xdrive", "sdrive", "turbo", "pro", "top",
    "premium", "ultimate", "executive", "vip", "ultra", "base", "standard", "special", "first", "black",
    "series", "performance", "competition", "touring", "sedan", "coupe", "spyder", "cabriolet", "roadster",
    "suv", "mpv", "tsi", "tfsi", "tdi", "amg", "gt", "rs",
  ]);

  let directModelRows: CarRow[] = [];
  if (tokens.length) {
    const candidates = await db.car.findMany({
      where: {
        status: "PUBLISHED",
        OR: tokens.map((t) => ({ model: { contains: t, mode: "insensitive" } })),
      },
      orderBy: [{ year: "desc" }],
      take: 40,
      select: CAR_SELECT,
    });
    const qNorm = q.replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
    const scored = candidates
      .map((c) => {
        const makeLower = c.make.toLowerCase();
        const modelLower = c.model.toLowerCase();
        const fullTitle = `${makeLower} ${modelLower}`.replace(/\s+/g, " ");
        const words = modelLower.split(/[^a-z0-9]+/).filter(Boolean);
        let score = 0;
        let specificMatches = 0;

        if (qNorm.includes(fullTitle)) {
          score += 100;
          specificMatches += 3;
        }
        if (qNorm.includes(makeLower)) score += 6;
        if (qNorm.includes(String(c.year))) score += 8;

        for (const t of tokens) {
          if (t === makeLower || t === String(c.year)) continue;
          const exactWord = words.includes(t);
          const partialWord = !exactWord && t.length >= 4 && modelLower.includes(t);
          if (!exactWord && !partialWord) continue;
          if (GENERIC_TRIM_WORDS.has(t)) {
            score += exactWord ? 2 : 1;
          } else {
            score += exactWord ? 18 : 10;
            specificMatches++;
          }
        }
        return { car: c, score, specificMatches };
      })
      .filter((x) => x.specificMatches > 0)
      .sort((a, b) => b.score - a.score || b.car.year - a.car.year);

    directModelRows = scored.slice(0, 3).map((x) => x.car);
  }

  // KEY HUMAN-SALES RULE:
  // Only show car cards when the customer:
  //   (1) named a specific car model (and isn't just asking a yes/no practicality question), OR
  //   (2) explicitly asked to see models now, OR
  //   (3) has narrowed down budget + need/body/brand (not just 2 lifestyle phrases without a budget!).
  const readyToRecommend =
    !isAdvisoryQuestion &&
    (directModelRows.length > 0 || wantsToSeeCarsNow || (hasBudget && criteriaCount >= 2) || (Boolean(matchedMake) && (hasBudget || hasBody || hasCondition)));

  if (!readyToRecommend) {
    if (hasFamily && hasSolo && !hasBudget) {
      return {
        reply:
          "Dạ nhu cầu **vừa chở gia đình thoải mái, vừa lâu lâu đi một mình gọn gàng, lái thích tay** thì chuẩn bài nhất là nhóm **SUV 5 chỗ cỡ vừa / Crossover thể thao hoặc Sedan hạng D–E** ạ! Mấy dòng này đi một mình không bị cồng kềnh như xe MPV 7 chỗ, mà cuối tuần chở cả nhà đi chơi vẫn rộng rãi, êm ái.\n\n" +
          "Anh/chị dự định tầm tài chính khoảng bao nhiêu (ví dụ **tầm 1–2 tỷ** hay **trên 2 tỷ**) và ưu tiên **xe mới cứng** hay **xe lướt đời cao** để em chốt đúng 2–3 mẫu sát nhất cho mình xem nhé?",
        cars: [],
      };
    }
    if (matchedMake) {
      return {
        reply:
          `Dạ **${matchedMake}** bên showroom em đang có khá nhiều mẫu 3D đẹp cả xe mới lẫn xe lướt luôn ạ! ` +
          `Anh/chị đang nhắm tầm tài chính khoảng bao nhiêu và thích dáng **Sedan** lịch lãm hay **SUV** gầm cao để em lọc đúng mấy chiếc hợp gu nhất cho mình nhé?`,
        cars: [],
      };
    }
    if (hasBudget && !hasBody) {
      return {
        reply:
          "Dạ tầm ngân sách đó tại **AutoVerse** có rất nhiều lựa chọn chất lượng luôn ạ! " +
          "Để em chọn sát nhất, anh/chị mua xe chủ yếu để **đi gia đình (SUV/MPV)**, **đi làm nội thành (Sedan/Hybrid)**, hay thiên về **cảm giác lái thể thao** ạ?",
        cars: [],
      };
    }
    if ((hasBody || hasFuel || hasCondition) && !hasBudget) {
      return {
        reply:
          `Dạ em nắm được hướng ${pitchReason ? `**${pitchReason}**` : "chọn xe"} của anh/chị rồi ạ! ` +
          "Anh/chị dự định tầm tài chính khoảng bao nhiêu (ví dụ **dưới 1 tỷ**, **1–2 tỷ**, hay **trên 2 tỷ**) và có ưu tiên **xe mới cứng** hay **xe lướt đời cao** không để em chốt đúng 2–3 mẫu đẹp nhất cho mình xem nhé?",
        cars: [],
      };
    }
    // Pure open-ended / casual conversation — NEVER dump random cars!
    return {
      reply:
        "Dạ em nghe đây ạ! Anh/chị cứ chia sẻ thoải mái nhu cầu hoặc băn khoăn của mình nhé — ví dụ như mình hay đi làm trong phố hay đi gia đình cuối tuần, dự trù tầm bao nhiêu tiền, hoặc có thích sẵn hãng xe nào chưa để em Minh Anh tư vấn từ từ cho mình ạ!",
      cars: [],
    };
  }

  const orderBy = /siêu xe|đắt nhất|cao cấp nhất|đẳng cấp/.test(recentUserText)
    ? [{ priceVnd: "desc" as const }]
    : /rẻ nhất|giá tốt|tiết kiệm/.test(recentUserText)
      ? [{ priceVnd: "asc" as const }]
      : [{ year: "desc" as const }, { priceVnd: "asc" as const }];

  let rows = directModelRows.length
    ? directModelRows
    : await db.car.findMany({ where, orderBy, take: 8, select: CAR_SELECT });

  if (rows.length === 0 && matchedMake) {
    rows = await db.car.findMany({
      where: { status: "PUBLISHED", make: matchedMake },
      orderBy,
      take: 8,
      select: CAR_SELECT,
    });
  }

  // Deduplicate by modelUrl so the 3D preview window never shows two identical 3D models (e.g. NEW + USED of same car)
  const seenModels = new Set<string>();
  const uniqueRows = rows.filter((r) => {
    const key = r.modelUrl || r.slug;
    if (seenModels.has(key)) return false;
    seenModels.add(key);
    return true;
  }).slice(0, 3);

  const cars = uniqueRows.map(toSuggested);

  // If the customer explicitly named a specific model (e.g. "tư vấn chi tiết chiếc Tucson", "Camry", "Urus"),
  // give the full detailed sales breakdown for that car and focus it in the 3D window!
  if (directModelRows.length > 0 && !/so sánh|nên chọn|khác nhau/.test(q)) {
    const primary = directModelRows[0];
    return {
      reply: formatDetailedCarPitch(primary),
      cars: cars.slice(0, 3),
      offeredSlug: primary.slug, // the pitch asks for a phone number to book this one car
    };
  }

  // Comparison pitch if user asked to compare and we found >= 2 cars
  if (/so sánh|nên chọn|khác nhau/.test(q) && rows.length >= 2) {
    const [a, b] = rows;
    return {
      reply:
        `Dạ để anh/chị dễ chốt, em so nhanh 2 mẫu rất đáng cân nhắc nhé:\n` +
        `• **${a.make} ${a.model} (${a.year})** — **${formatVnd(a.priceVnd)}** (${LABELS[a.bodyType]}, ${LABELS[a.fuel]}, ${a.condition === "NEW" ? "Mới cứng" : "Qua sử dụng"}).\n` +
        `• **${b.make} ${b.model} (${b.year})** — **${formatVnd(b.priceVnd)}** (${LABELS[b.bodyType]}, ${LABELS[b.fuel]}, ${b.condition === "NEW" ? "Mới cứng" : "Qua sử dụng"}).\n\n` +
        `Anh/chị thích dáng chiếc nào hơn thì nhắn tên xe đó để em tư vấn chi tiết hơn ạ!`,
      cars: cars.slice(0, 2),
    };
  }

  if (!cars.length) {
    return {
      reply:
        "Dạ hiện tại trong 206 mẫu xe của showroom chưa có chiếc nào khớp đúng 100% cả hai tiêu chí này ạ. " +
        "Anh/chị có muốn em nới nhẹ tầm giá thêm một chút hoặc chuyển sang tham khảo thêm xe lướt đời cao không ạ?",
      cars: [],
    };
  }

  if (!cars.some((c) => c.modelUrl)) {
    return {
      reply:
        `Dạ em gửi anh/chị **${cars.length} mẫu xe** phù hợp${pitchReason ? ` với nhu cầu **${pitchReason}**` : ""}:\n` +
        cars.map((c, idx) => `${idx + 1}. **${c.title}** — ${c.price}`).join("\n") +
        "\n\nAnh/chị ưng chiếc nào cứ **nhắn tên xe đó**, em tư vấn kỹ hơn cho mình ạ!",
      cars,
    };
  }

  const intro = pitchReason
    ? `Dạ dựa trên nhu cầu **${pitchReason}** mình vừa trao đổi, em đã mở sẵn **cửa sổ mô hình 3D ở giữa màn hình** với **${cars.length} mẫu xe** sát nhất để anh/chị xoay 360°, phóng to & thử màu sơn trực tiếp:`
    : `Dạ em đã mở sẵn **cửa sổ mô hình 3D ở giữa màn hình** với **${cars.length} mẫu xe** phù hợp để anh/chị tham khảo trước:`;

  return {
    reply:
      `${intro}\n` +
      cars.map((c, idx) => `${idx + 1}. **${c.title}**`).join("\n") +
      `\n\nAnh/chị cứ xoay xem dáng xe trước nhé — ưng chiếc nào cứ **nhắn tên xe đó** (hoặc bấm nút **Tư vấn chi tiết** trên khung 3D), em sẽ phân tích sâu thông số, giá lăn bánh và phương án trả góp cho mình ạ!`,
    cars,
  };
}

// Compact cached catalog index for Gemini LLM (~12KB for 206 cars, refreshed every 60s)
let catalogCache: { text: string; at: number } | null = null;
async function getCompactCatalogText(): Promise<string> {
  if (catalogCache && Date.now() - catalogCache.at < 60_000) return catalogCache.text;
  const all = await db.car.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ make: "asc" }, { priceVnd: "asc" }],
    select: { slug: true, make: true, model: true, year: true, priceVnd: true, condition: true, bodyType: true, fuel: true, mileageKm: true, modelUrl: true },
  });
  const text = all
    .map((c) => {
      const p = (Number(c.priceVnd) / 1_000_000_000).toFixed(2).replace(/\.00$/, "") + "tỷ";
      const cond = c.condition === "NEW" ? "Mới" : `Cũ(${Math.round(c.mileageKm / 1000)}k km)`;
      return `${c.slug}|${c.make} ${c.model} ${c.year}|${cond}|${c.bodyType}|${c.fuel}|${p}|${c.modelUrl ? "3D" : "chỉ ảnh"}`;
    })
    .join("\n");
  catalogCache = { text, at: Date.now() };
  return text;
}

async function askGeminiSales(params: {
  apiKey: string;
  message: string;
  history: { role: "user" | "assistant"; text: string }[];
  pronoun: "anh" | "chị" | "anh/chị";
  currentCar: CarRow | null;
  locale: Locale;
  image?: { mimeType: "image/jpeg" | "image/png" | "image/webp"; data: string };
}): Promise<{ reply: string; cars: SuggestedCar[] } | null> {
  const { apiKey, message, history, pronoun, currentCar, locale, image } = params;
  const localeOpt = getLocaleOption(locale);
  const localeHint = `\n[NGÔN NGỮ WEBSITE KHÁCH ĐANG CHỌN: ${localeOpt.country} — ${localeOpt.aiLanguageName}. BẮT BUỘC trả lời bằng ${localeOpt.aiLanguageName} (trừ khi tin nhắn mới nhất của khách chủ động viết bằng một ngôn ngữ khác rõ ràng thì trả lời theo ngôn ngữ tin nhắn đó). Nếu khách chỉ gửi ảnh xe không kèm chữ, hãy trả lời bằng ${localeOpt.aiLanguageName}.]`;
  const catalogText = await getCompactCatalogText();
  const b = extractBirthDate(message);
  const fsHint = b
    ? (() => {
        const fs = getFengShuiByYear(b.year);
        return `\n[Tra cứu phong thủy chính xác: Năm ${b.year} là tuổi ${fs.canChi}, Mệnh ${fs.menh}. Tương sinh: ${fs.tuongSinh}. Tương hợp: ${fs.tuongHop}. Nên tránh: ${fs.nenTranh}]`;
      })()
    : "";
  const pronounHint =
    pronoun !== "anh/chị"
      ? `\n[Xưng hô BẮT BUỘC: Khách tự xưng là "${pronoun}", hãy gọi khách là "${pronoun}" xuyên suốt, TUYỆT ĐỐI KHÔNG viết "anh/chị".]`
      : "";
  const carHint = currentCar
    ? `\n[Xe khách đang xem trên màn hình: ${currentCar.slug} — ${currentCar.make} ${currentCar.model} (${currentCar.year}), lăn bánh TP.HCM ${formatVnd(currentCar.priceVnd)}, ${currentCar.condition === "NEW" ? "Mới cứng" : `Qua sử dụng ${formatKm(currentCar.mileageKm)}`}]`
    : "";
  const visionHint = image
    ? `\n[NHẬN DIỆN ẢNH XE: Khách vừa gửi kèm hình ảnh một chiếc xe. Hãy quan sát kỹ logo, đèn, lưới tản nhiệt, kiểu dáng và màu sơn trong ảnh để nhận diện chính xác Hãng + Dòng xe + Đời xe ước tính. Sau đó đối chiếu ngay với DANH SÁCH 206 XE bên dưới:\n` +
      `- Nếu showroom CÓ đúng mẫu xe đó (hoặc khác đời 1–3 năm): nói rõ tên xe nhận diện được, báo giá lăn bánh TP.HCM và BẮT BUỘC đưa slug chính xác vào "showSlugs".\n` +
      `- Nếu showroom CHƯA có đúng mẫu đó: vẫn nói chính xác tên xe trong ảnh, rồi gợi ý 2–3 mẫu tương tự nhất (cùng hãng hoặc cùng phân khúc/kiểu dáng) hiện có trong danh sách vào "showSlugs".\n` +
      `- Nếu ảnh không phải ô tô hoặc quá mờ không nhìn rõ xe: trả lời nhẹ nhàng, lịch sự mời khách gửi ảnh rõ hơn.]`
    : "";

  const systemInstruction =
    `${SALES_SYSTEM_PROMPT}${localeHint}${pronounHint}${carHint}${fsHint}${visionHint}\n\n` +
    `Định dạng trả về BẮT BUỘC là JSON thuần với đúng 2 trường:\n` +
    `{"reply": "câu trả lời tự nhiên bằng ĐÚNG ngôn ngữ khách hàng vừa nhắn (hỗ trợ **in đậm**)", "showSlugs": []}\n` +
    `- "showSlugs": CHỈ điền tối đa 3 slug chính xác từ danh sách xe bên dưới KHI khách gửi ảnh xe, đã chốt rõ nhu cầu, hỏi xem mẫu xe, hoặc hỏi tư vấn chi tiết 1 mẫu xe cụ thể. Khi chỉ đang trò chuyện, hỏi đáp đời thường, hoặc hỏi "có được không?" thì ĐỂ MẢNG RỖNG [].\n` +
    `- CHỈ xe có "3D" ở cuối dòng mới có mô hình 3D; xe khác chỉ có ảnh, không được hứa mở 3D. Khi "showSlugs" có xe 3D, hãy nhắc ngắn gọn (bằng đúng ngôn ngữ của khách) rằng em đã mở cửa sổ mô hình 3D ở giữa màn hình để khách xoay 360° & thử màu sơn, ưng chiếc nào nhắn tên xe để em tư vấn sâu hơn.\n` +
    `- Khi trả góp: ước tính vay 80%, trả trước 20%, lãi ~8,5%/năm trong 7 năm.\n\n` +
    `DANH SÁCH 206 XE HIỆN CÓ TẠI AUTOVERSE (slug|tên|tình trạng|kiểu|nhiên liệu|giá lăn bánh TP.HCM|3D hoặc chỉ ảnh):\n${catalogText}`;

  const userParts: Array<{ text: string } | { inline_data: { mime_type: string; data: string } }> = [];
  if (image) {
    userParts.push({ inline_data: { mime_type: image.mimeType, data: image.data } });
  }
  userParts.push({
    text: message || "Nhờ em xem giúp ảnh này là xe gì và showroom bên mình có mẫu này hoặc mẫu tương tự không ạ?",
  });

  const contents = [
    ...history.slice(-6).map((h) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.text }],
    })),
    { role: "user", parts: userParts },
  ];

  const primaryModel = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
  const modelChain = Array.from(
    new Set([primaryModel, "gemini-2.5-flash", "gemini-3.5-flash", "gemini-2.5-flash-lite", "gemini-3.1-flash-lite"])
  );
  const payload = JSON.stringify({
    system_instruction: { parts: [{ text: systemInstruction }] },
    contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1400,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          reply: { type: "STRING" },
          showSlugs: { type: "ARRAY", items: { type: "STRING" } },
        },
        required: ["reply", "showSlugs"],
      },
    },
  });

  const RETRYABLE_STATUSES = new Set([404, 408, 429, 500, 502, 503, 504]);
  let rawText = "";
  for (const model of modelChain) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          // Key in a header, not the URL, so it never lands in proxy/access logs.
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
          body: payload,
          // Per-model timeout so a stalled model falls through to the next one in modelChain.
          signal: AbortSignal.timeout(15_000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
        const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
        if (candidateText) {
          rawText = candidateText;
          break;
        }
        console.warn(`[chat] Gemini (${model}) returned empty candidate, trying next model`);
        continue;
      }
      const errText = (await res.text()).slice(0, 200);
      console.warn(`[chat] Gemini (${model}) error:`, res.status, errText);
      if (!RETRYABLE_STATUSES.has(res.status)) {
        break;
      }
    } catch (err) {
      console.warn(`[chat] Gemini (${model}) request failed, trying next model:`, err instanceof Error ? err.message : err);
    }
  }
  if (!rawText) return null;

  let reply = rawText;
  let slugs: string[] = [];
  try {
    const parsed = JSON.parse(rawText);
    if (typeof parsed.reply === "string") reply = parsed.reply;
    if (Array.isArray(parsed.showSlugs)) {
      slugs = parsed.showSlugs.filter((s: unknown): s is string => typeof s === "string").slice(0, 3);
    }
  } catch {
    // Resilient fallback if an unescaped quote or token cap broke JSON.parse
    const replyMatch = rawText.match(/"reply"\s*:\s*"([\s\S]*?)(?:"\s*,\s*"showSlugs"|"\s*\}|$)/);
    if (replyMatch?.[1]) {
      reply = replyMatch[1].replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\+$/, "");
    }
    const slugsBlock = rawText.match(/"showSlugs"\s*:\s*\[([\s\S]*?)\]/);
    if (slugsBlock?.[1]) {
      slugs = Array.from(slugsBlock[1].matchAll(/"([a-z0-9-]+)"/g), (m) => m[1]).slice(0, 3);
    }
  }

  let cars: SuggestedCar[] = [];
  if (slugs.length) {
    const found = await db.car.findMany({
      where: { slug: { in: slugs }, status: "PUBLISHED" },
      select: CAR_SELECT,
    });
    const bySlug = new Map(found.map((c) => [c.slug, c]));
    const seenModels = new Set<string>();
    cars = slugs
      .map((s) => bySlug.get(s))
      .filter((c): c is CarRow => {
        if (!c) return false;
        const key = c.modelUrl || c.slug;
        if (seenModels.has(key)) return false;
        seenModels.add(key);
        return true;
      })
      .map(toSuggested);
  }

  if (cars.length && !cars.some((c) => c.modelUrl)) reply = dropPromised3d(reply);
  return { reply: applyPronoun(reply, pronoun), cars };
}

export async function POST(req: Request) {
  try {
    return await handleChat(req);
  } catch (err) {
    console.error(JSON.stringify({ level: "error", msg: "chat_error", err: String(err) }));
    return NextResponse.json({ error: "Dạ hệ thống đang gặp sự cố, anh/chị thử lại sau ít phút giúp em nhé!" }, { status: 500 });
  }
}

async function handleChat(req: Request) {
  // chat:all caps the paid LLM spend when X-Forwarded-For is forged to dodge the per-IP limit.
  if (!rateLimit(`chat:${clientIp(req)}`, 20, 60_000) || !rateLimit("chat:all", 300, 60_000)) {
    return NextResponse.json({ error: "Anh/chị gửi tin nhắn hơi nhanh, vui lòng đợi 1 phút rồi nhắn lại giúp em nhé." }, { status: 429 });
  }

  const parsed = chatBody.safeParse(await readJson(req, 3_500_000)) // image ≤ 2.5 MB base64;
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const { message, chatId, currentSlug, leadSlug, locale: rawLocale, history, image } = parsed.data;
  const locale = normalizeLocale(rawLocale);
  const effectiveMessage =
    message || (image ? "Please identify the car in this photo and show matching 3D models." : "");
  const phone = extractVnPhone(effectiveMessage);
  const carSlug = phone ? leadSlug : currentSlug;
  const currentCar = carSlug
    ? await db.car.findFirst({ where: { slug: carSlug, status: "PUBLISHED" }, select: CAR_SELECT })
    : null;

  const openragUrl = (process.env.OPENRAG_URL || "http://localhost:3001").replace(/\/$/, "");
  const openragKey = process.env.OPENRAG_API_KEY?.trim();

  const userTexts = [...(history ?? []).filter((h) => h.role === "user").map((h) => h.text), effectiveMessage];
  const pronoun = detectCustomerPronoun(userTexts);

  // 1. Always capture phone-number test-drive bookings into PostgreSQL Lead table first
  // Same bucket as POST /api/leads so the chat cannot be used to bypass the lead limit.
  if (phone && (!rateLimit(`lead:${clientIp(req)}`) || !rateLimit("lead:all", 60))) {
    return NextResponse.json({ error: "Anh/chị gửi số điện thoại hơi nhiều lần, vui lòng đợi 1 phút rồi thử lại giúp em nhé." }, { status: 429 });
  }

  // 2. Primary real LLM: Google Gemini API (supports text + Vision car image recognition)
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey && !phone) {
    try {
      const gem = await askGeminiSales({
        apiKey: geminiKey,
        message: effectiveMessage,
        history: history ?? [],
        pronoun,
        currentCar,
        locale,
        image,
      });
      if (gem) {
        return NextResponse.json({
          reply: gem.reply,
          chatId,
          provider: "gemini",
          cars: gem.cars,
        });
      }
    } catch (err) {
      console.warn("[chat] Gemini request failed, falling back:", err instanceof Error ? err.message : err);
    }
  }

  // A phone number must still reach the lead step below, photo or not.
  if (image && !phone) {
    return NextResponse.json({
      reply: applyPronoun(
        "Dạ hiện hệ thống nhận diện hình ảnh AI đang bận nhẹ trong giây lát. Anh/chị thử gửi lại ảnh sau vài giây hoặc mô tả nhanh hãng/kiểu dáng xe giúp em nhé!",
        pronoun
      ),
      chatId,
      provider: "showroom-db",
      cars: [],
    });
  }

  // 3. Secondary LLM: OpenRAG (when OPENRAG_API_KEY is configured)
  if (openragKey && !phone) {
    try {
      const client = new OpenRAGClient({ apiKey: openragKey, baseUrl: openragUrl });
      const pronounHint = pronoun !== "anh/chị" ? `\n[Xưng hô: Khách tự xưng là "${pronoun}", hãy gọi khách là "${pronoun}" xuyên suốt, KHÔNG dùng "anh/chị".]` : "";
      const contextLine = currentCar
        ? `\n[Ngữ cảnh: Khách đang xem trang chi tiết xe ${currentCar.make} ${currentCar.model} (${currentCar.year}), giá lăn bánh ${formatVnd(currentCar.priceVnd)}, link /cars/${currentCar.slug}]`
        : "";
      const b = extractBirthDate(message);
      const fsLine = b
        ? (() => {
            const fs = getFengShuiByYear(b.year);
            return `\n[Tra cứu phong thủy chính xác: Năm ${b.year} là tuổi ${fs.canChi}, Mệnh ${fs.menh}. Tương sinh: ${fs.tuongSinh}. Tương hợp: ${fs.tuongHop}. Nên tránh: ${fs.nenTranh}]`;
          })()
        : "";
      const res = await client.chat.create({
        message: `${SALES_SYSTEM_PROMPT}${pronounHint}${contextLine}${fsLine}\n\nKhách hàng nói: ${message}`,
        chatId,
      });
      if (res?.response) {
        return NextResponse.json({
          reply: applyPronoun(res.response, pronoun),
          chatId: res.chatId ?? chatId,
          provider: "openrag",
          cars: [],
        });
      }
    } catch (err) {
      console.warn("[chat] OpenRAG unavailable, falling back to sales consultant engine:", err instanceof Error ? err.message : err);
    }
  }

  // The photo is not stored and may show another car, so tell the staff to ask about it.
  const fb = await salesConsultantReply(image ? `[Khách gửi kèm ảnh] ${message}` : message, currentCar, history, phone);
  return NextResponse.json({
    reply: applyPronoun(fb.reply, pronoun),
    chatId,
    provider: "showroom-db",
    cars: fb.cars,
    offeredSlug: fb.offeredSlug,
  });
}
