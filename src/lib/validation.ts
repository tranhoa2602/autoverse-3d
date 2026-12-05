import { z } from "zod";

// Mirrors prisma/schema.prisma enums. Kept Prisma-free so tests run without a DB.
export const BODY_TYPES = ["SEDAN", "SUV", "HATCHBACK", "PICKUP", "COUPE", "MPV"] as const;
export const FUELS = ["GASOLINE", "DIESEL", "HYBRID", "ELECTRIC"] as const;
export const TRANSMISSIONS = ["AUTOMATIC", "MANUAL"] as const;
export const CONDITIONS = ["NEW", "USED"] as const;
export const CAR_STATUSES = ["DRAFT", "PUBLISHED", "SOLD"] as const;
export const LEAD_TYPES = ["CONTACT", "TEST_DRIVE"] as const;
export const LEAD_STATUSES = ["NEW", "CONTACTED", "CLOSED"] as const;
export const ROLES = ["CUSTOMER", "SALES", "ADMIN"] as const;
export type Role = (typeof ROLES)[number];

const emptyToUndefined = (v: unknown) => (v === "" || v === null ? undefined : v);
const optional = <T extends z.ZodType>(s: T) => z.preprocess(emptyToUndefined, s.optional());

export const SORTS = ["new", "price_asc", "price_desc", "year_desc", "km_asc"] as const;

export const carQuerySchema = z.object({
  q: optional(z.string().trim().max(80)),
  make: optional(z.string().trim().max(40)),
  bodyType: optional(z.enum(BODY_TYPES)),
  fuel: optional(z.enum(FUELS)),
  condition: optional(z.enum(CONDITIONS)),
  minPrice: optional(z.coerce.number().int().nonnegative()),
  maxPrice: optional(z.coerce.number().int().nonnegative()),
  sort: optional(z.enum(SORTS)),
  cursor: optional(z.string().max(40)),
  before: optional(z.string().max(40)),
  limit: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(48).default(12)),
});
export type CarQuery = z.infer<typeof carQuerySchema>;

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Màu phải dạng #RRGGBB");
const httpsUrl = z.url({ protocol: /^https?$/ }).max(500);
// Model files may also be served by this app: bundled in public/models, or uploaded in /admin (/uploads/models).
const modelUrl = z.union([httpsUrl, z.string().regex(/^\/models\/(?!.*\.\.)[A-Za-z0-9._-]+\.glb$/), z.string().regex(/^\/uploads\/models\/[a-z0-9-]+\.glb$/)]);

// No .default() here: zod applies defaults even inside .partial(), which would wipe fields on PATCH.
const carEditable = z.object({
  make: z.string().trim().min(1).max(40),
  model: z.string().trim().min(1).max(60),
  year: z.number().int().min(1950).max(new Date().getFullYear() + 1),
  priceVnd: z.number().int().positive().max(1e14),
  mileageKm: z.number().int().nonnegative().max(2_000_000),
  bodyType: z.enum(BODY_TYPES),
  fuel: z.enum(FUELS),
  transmission: z.enum(TRANSMISSIONS),
  condition: z.enum(CONDITIONS),
  status: z.enum(CAR_STATUSES),
  colors: z.array(hex).min(1).max(12),
  modelUrl: modelUrl.optional(),
  imageUrl: httpsUrl.optional(),
  imageCredit: z.string().max(200).optional(),
  modelCredit: z.string().max(300).optional(),
  description: z.string().max(5000),
});

export const carCreateSchema = carEditable.extend({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80),
  dealerId: z.string().min(1).max(40),
  mileageKm: carEditable.shape.mileageKm.default(0),
  status: carEditable.shape.status.default("DRAFT"),
  description: carEditable.shape.description.default(""),
});
// dealerId and slug are identity: not editable via PATCH.
export const carUpdateSchema = carEditable.partial().strict();

// The terms/privacy checkbox; only "true" passes. Not stored: the form cannot be sent without it.
const CONSENT = z.literal("true", "Cần đồng ý điều khoản");

export const leadCreateSchema = z
  .object({
    carId: z.string().min(1).max(40),
    type: z.enum(LEAD_TYPES),
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().regex(/^(\+84|0)\d{9,10}$/, "Số điện thoại không hợp lệ"),
    email: optional(z.email().max(120)),
    message: optional(z.string().trim().max(1000)),
    preferredAt: optional(z.coerce.date()),
    consent: CONSENT,
  })
  .refine((l) => l.type !== "TEST_DRIVE" || (l.preferredAt && l.preferredAt.getTime() > Date.now()), {
    message: "Chọn thời gian lái thử trong tương lai",
    path: ["preferredAt"],
  });

export const leadQuerySchema = z.object({
  status: optional(z.enum(LEAD_STATUSES)),
  cursor: optional(z.string().max(40)),
  limit: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(100).default(50)),
});

// Customer accounts. Email is lower-cased so "A@x.vn" and "a@x.vn" are one account.
const accountEmail = z.string().trim().toLowerCase().pipe(z.email("Email không hợp lệ").max(254));
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Nhập họ tên").max(80),
  email: accountEmail,
  phone: optional(z.string().trim().regex(/^(\+84|0)\d{9,10}$/, "Số điện thoại không hợp lệ")),
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự").max(128, "Mật khẩu tối đa 128 ký tự"),
  consent: CONSENT,
});
export const loginSchema = z.object({
  email: accountEmail,
  password: z.string().min(1, "Nhập mật khẩu").max(128),
});

const vnPhone = z.string().trim().regex(/^(\+84|0)\d{9,10}$/, "Số điện thoại không hợp lệ");
export const dealerSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Chỉ chữ thường, số và dấu gạch").max(60),
  name: z.string().trim().min(2).max(80),
  phone: vnPhone,
  email: z.string().trim().toLowerCase().pipe(z.email("Email không hợp lệ").max(120)),
  city: z.string().trim().min(2).max(60),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Nhập họ tên").max(80),
  phone: optional(vnPhone),
});
// current is required only when the account already has a password (checked in the action).
export const passwordSchema = z.object({
  current: optional(z.string().max(128)),
  password: z.string().min(8, "Mật khẩu tối thiểu 8 ký tự").max(128, "Mật khẩu tối đa 128 ký tự"),
});
