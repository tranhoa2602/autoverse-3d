import { NextResponse } from "next/server";
import { OpenRAGClient } from "openrag-sdk";
import { z } from "zod";
import { db } from "@/lib/db";
import { formatVnd, LABELS } from "@/lib/format";
import { clientIp, rateLimit } from "@/lib/http";

const chatBody = z.object({
  message: z.string().trim().min(1, "Vui lòng nhập câu hỏi").max(1000),
  chatId: z.string().max(120).optional(),
});

type SuggestedCar = {
  slug: string;
  title: string;
  price: string;
  meta: string;
};

// Smart live-DB showroom advisor used when OpenRAG API key isn't configured yet or OpenRAG is offline.
async function fallbackShowroomReply(message: string): Promise<{ reply: string; cars: SuggestedCar[] }> {
  const q = message.toLowerCase().normalize("NFC");

  const where: Record<string, unknown> = { status: "PUBLISHED", modelUrl: { not: null } };

  // Detect condition
  if (/mới cứng|xe mới|chưa lăn bánh|\bnew\b/.test(q)) where.condition = "NEW";
  else if (/qua sử dụng|xe cũ|xe lướt|\bused\b/.test(q)) where.condition = "USED";

  // Detect fuel
  if (/xe điện|thuần điện|\bev\b|electric/.test(q)) where.fuel = "ELECTRIC";
  else if (/hybrid|xăng lai điện|phev|hev/.test(q)) where.fuel = "HYBRID";
  else if (/máy dầu|diesel/.test(q)) where.fuel = "DIESEL";
  else if (/máy xăng|chạy xăng/.test(q)) where.fuel = "GASOLINE";

  // Detect body type
  if (/suv|gầm cao|7 chỗ/.test(q)) where.bodyType = "SUV";
  else if (/sedan/.test(q)) where.bodyType = "SEDAN";
  else if (/bán tải|pickup/.test(q)) where.bodyType = "PICKUP";
  else if (/siêu xe|coupe|thể thao|hypercar|supercar/.test(q)) where.bodyType = "COUPE";
  else if (/mpv|gia đình|đa dụng/.test(q)) where.bodyType = "MPV";
  else if (/hatchback|nhỏ gọn/.test(q)) where.bodyType = "HATCHBACK";

  // Detect budget (e.g. "dưới 2 tỷ", "từ 1 đến 3 tỷ", "800 triệu", "trên 10 tỷ")
  const parseAmount = (numStr: string, unit: string) => {
    const n = parseFloat(numStr.replace(",", "."));
    if (!Number.isFinite(n)) return null;
    return /tỷ|tỉ|ty|ti/.test(unit) ? Math.round(n * 1_000_000_000) : Math.round(n * 1_000_000);
  };
  const underMatch = q.match(/(?:dưới|tầm|khoảng|tối đa|<=?)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|ty|ti|triệu|trieu|tr)/);
  const overMatch = q.match(/(?:trên|từ|>=?)\s*(\d+(?:[.,]\d+)?)\s*(tỷ|tỉ|ty|ti|triệu|trieu|tr)/);
  const priceFilter: Record<string, bigint> = {};
  if (underMatch) {
    const v = parseAmount(underMatch[1], underMatch[2]);
    if (v) priceFilter.lte = BigInt(v);
  }
  if (overMatch) {
    const v = parseAmount(overMatch[1], overMatch[2]);
    if (v) priceFilter.gte = BigInt(v);
  }
  if (Object.keys(priceFilter).length) where.priceVnd = priceFilter;

  // Detect brand name
  const knownMakes = [
    "VinFast", "Toyota", "Lexus", "Honda", "Acura", "Mazda", "Hyundai", "Kia", "Ford", "Ram",
    "Mercedes-Benz", "BMW", "Audi", "Volkswagen", "Porsche", "Land Rover", "Bentley", "Rolls-Royce",
    "Lamborghini", "Ferrari", "Maserati", "McLaren", "Aston Martin", "Volvo", "Subaru", "Skoda",
    "Wuling", "BYD", "Peugeot", "Jeep", "Tesla",
  ];
  const matchedMake = knownMakes.find((m) => q.includes(m.toLowerCase()) || (m === "Mercedes-Benz" && /\bmerc\b|mercedes/.test(q)) || (m === "Volkswagen" && /\bvw\b/.test(q)));
  if (matchedMake) where.make = matchedMake;

  // Tax / showroom pricing FAQ
  if (/thuế|lăn bánh|trước bạ|phí biển/.test(q) && !matchedMake && !Object.keys(priceFilter).length) {
    return {
      reply:
        "Tất cả giá hiển thị trên AutoVerse đều là **giá lăn bánh showroom tại Việt Nam (TP.HCM)**, đã bao gồm thuế nhập khẩu, thuế TTĐB, VAT 10%, lệ phí trước bạ (10% với xe mới, 2% với xe qua sử dụng; xe điện mới được miễn lệ phí trước bạ) và phí biển số/đăng kiểm.\n\nBạn có thể mở bất kỳ xe nào để xem bảng phân tách thuế chi tiết, hoặc cho mình biết tầm giá và hãng xe bạn đang quan tâm nhé!",
      cars: [],
    };
  }

  const orderBy = /siêu xe|đắt nhất|cao cấp nhất/.test(q)
    ? [{ priceVnd: "desc" as const }]
    : /rẻ nhất|giá tốt/.test(q)
      ? [{ priceVnd: "asc" as const }]
      : [{ year: "desc" as const }, { priceVnd: "asc" as const }];

  let rows = await db.car.findMany({
    where,
    orderBy,
    take: 5,
    select: { slug: true, make: true, model: true, year: true, priceVnd: true, condition: true, bodyType: true, fuel: true },
  });

  // Fallback keyword search on model/make if filters were too narrow or user typed a specific model name (e.g. "Camry", "Teramont", "911")
  if (rows.length === 0 || (Object.keys(where).length === 2 && q.length >= 2)) {
    const tokens = q.split(/\s+/).filter((t) => t.length >= 2 && !/^(xe|cho|tôi|tư|vấn|tìm|mua|xem|giá|bao|nhiêu|có|không|nào|mẫu|3d|với|của)$/.test(t));
    if (tokens.length) {
      const kwRows = await db.car.findMany({
        where: {
          status: "PUBLISHED",
          modelUrl: { not: null },
          OR: tokens.flatMap((t) => [
            { model: { contains: t, mode: "insensitive" } },
            { make: { contains: t, mode: "insensitive" } },
          ]),
        },
        orderBy: [{ year: "desc" }],
        take: 5,
        select: { slug: true, make: true, model: true, year: true, priceVnd: true, condition: true, bodyType: true, fuel: true },
      });
      if (kwRows.length) rows = kwRows;
    }
  }

  const cars: SuggestedCar[] = rows.map((c) => ({
    slug: c.slug,
    title: `${c.make} ${c.model} (${c.year})`,
    price: formatVnd(c.priceVnd),
    meta: `${c.condition === "NEW" ? "Mới cứng" : "Qua sử dụng"} · ${LABELS[c.bodyType] ?? c.bodyType} · ${LABELS[c.fuel] ?? c.fuel}`,
  }));

  if (!cars.length) {
    return {
      reply:
        "Hiện tại mình chưa tìm thấy mẫu xe khớp hoàn toàn với yêu cầu này trong 206 xe 3D của showroom. Bạn thử nới rộng tầm giá hoặc hỏi theo hãng xe (VD: *SUV dưới 2 tỷ*, *BMW mới*, *Toyota hybrid*, *Siêu xe Ferrari*) nhé!",
      cars: [],
    };
  }

  return {
    reply: `Mình tìm thấy **${cars.length} mẫu xe 3D** phù hợp tại AutoVerse Sài Gòn. Bạn bấm vào từng xe bên dưới để xoay 360°, đổi màu sơn và xem bảng giá lăn bánh chi tiết:`,
    cars,
  };
}

export async function POST(req: Request) {
  if (!rateLimit(`chat:${clientIp(req)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Bạn gửi tin nhắn quá nhanh, vui lòng thử lại sau 1 phút." }, { status: 429 });
  }

  const parsed = chatBody.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const { message, chatId } = parsed.data;
  const openragUrl = (process.env.OPENRAG_URL || "http://localhost:3001").replace(/\/$/, "");
  const openragKey = process.env.OPENRAG_API_KEY?.trim();

  if (openragKey) {
    try {
      const client = new OpenRAGClient({ apiKey: openragKey, baseUrl: openragUrl });
      const res = await client.chat.create({
        message: `Bạn là chuyên viên tư vấn showroom ô tô AutoVerse Sài Gòn. Trả lời bằng tiếng Việt ngắn gọn, thân thiện, dựa trên dữ liệu xe của showroom và kèm đường dẫn /cars/<slug> nếu gợi ý xe.\n\nKhách hàng hỏi: ${message}`,
        chatId,
      });
      if (res?.response) {
        return NextResponse.json({
          reply: res.response,
          chatId: res.chatId ?? chatId,
          provider: "openrag",
          cars: [],
        });
      }
    } catch (err) {
      console.warn("[chat] OpenRAG unavailable, falling back to live DB advisor:", err instanceof Error ? err.message : err);
    }
  }

  const fb = await fallbackShowroomReply(message);
  return NextResponse.json({
    reply: fb.reply,
    chatId,
    provider: "showroom-db",
    cars: fb.cars,
  });
}
