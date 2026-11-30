# AutoVerse 3D — Kiến trúc hệ thống (MVP)

Sàn giao dịch xe hơi có trình xem 3D. Người mua xem xe 360°, đổi màu sơn, gửi yêu cầu liên hệ / đặt lái thử. Đại lý (admin) đăng xe qua API.

## 1. Nguyên tắc

- **Một ứng dụng, stateless, công nghệ nhàm chán**: Next.js (UI + API) + PostgreSQL. Không microservice cho tới khi số liệu bắt buộc.
- **Đọc nhiều, ghi ít**: 99% traffic là xem xe → cache ở CDN, render server + ISR. Ghi duy nhất là `leads`.
- **Tài sản 3D nằm trên CDN/Object storage**, không đi qua app server.

## 2. Kiến trúc tổng thể

```
 Trình duyệt ──► CDN (Vercel/CloudFront) ──► Next.js (N instance, stateless) ──► PostgreSQL (primary)
     │              │  cache HTML/API GET 60s          │                         └► read replica (giai đoạn 2)
     │              │                                   └► Redis (giai đoạn 2: rate limit, cache)
     └──── tải .glb / ảnh trực tiếp ──► Object storage (S3/R2) + CDN
```

| Tầng | MVP | Khi tăng tải (triệu user) |
|---|---|---|
| Edge | CDN cache `s-maxage=60, stale-while-revalidate` | giữ nguyên, tăng TTL |
| App | Next.js 1 container | autoscale ngang (stateless) |
| DB | Postgres 1 node, index theo truy vấn | PgBouncer + read replica cho GET |
| Rate limit | in-memory theo IP | Redis/Upstash |
| Tìm kiếm | `ILIKE` + index | Postgres FTS → Meilisearch/OpenSearch |
| 3D | GLB Draco trên CDN, fallback xe dựng sẵn | LOD, KTX2 texture |
| Auth admin | Bearer `ADMIN_TOKEN` | Auth.js + bảng `users` có role |

Ước lượng: 1M user/tháng ≈ 30–100 req/s đỉnh. Với cache CDN 60s, DB chỉ nhận vài req/s → 1 Postgres là đủ.

## 3. Cấu trúc thư mục

```
3Dweb/
├─ docs/                     # kiến trúc + brief cho Antigravity
├─ prisma/
│  ├─ data/                  # brands.ts, cars.ts (dữ liệu sửa tay), model-credits.json (script ghi)
│  ├─ schema.prisma          # lược đồ DB
│  └─ seed.ts                # dữ liệu mẫu
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx, page.tsx, globals.css   # trang chủ + design tokens
│  │  ├─ cars/page.tsx                        # danh sách + bộ lọc
│  │  ├─ cars/[slug]/page.tsx                 # chi tiết + 3D + form
│  │  └─ api/
│  │     ├─ health/route.ts
│  │     ├─ cars/route.ts                     # GET list, POST create (admin)
│  │     ├─ cars/[slug]/route.ts              # GET one, PATCH (admin)
│  │     └─ leads/route.ts                    # POST (public), GET (admin)
│  ├─ components/            # CarViewer (3D), CarCard, LeadForm, Filters
│  └─ lib/                   # db, validation (zod), cars (query), http helpers
├─ tests/                    # node:test
├─ docker-compose.yml        # Postgres local
└─ Dockerfile                # image production (standalone)
```

## 4. Lược đồ cơ sở dữ liệu

Xem `prisma/schema.prisma`. Tóm tắt:

```
Brand (name) ···· Car.make (khớp theo tên, API chặn hãng lạ)
Dealer 1───* Car 1───* Lead
```

- **Brand**: `id, slug(unique), name(unique), country` — danh mục 43 hãng bán ở Việt Nam, sửa trong `prisma/seed.ts`
- **Dealer**: `id, slug(unique), name, phone, email, city`
- **Car**: `id, dealerId(FK), slug(unique), make, model, year, priceVnd(BigInt), mileageKm, bodyType, fuel, transmission, condition, status(DRAFT|PUBLISHED|SOLD), colors(text[] hex), modelUrl(.glb), imageUrl, description, createdAt, updatedAt`
  - Index: `(status, createdAt, id)` cho phân trang keyset, `(status, make)`, `(status, priceVnd)`, `(dealerId)`.
- **Lead**: `id, carId(FK), type(CONTACT|TEST_DRIVE), name, phone, email?, message?, preferredAt?, status(NEW|CONTACTED|CLOSED), createdAt`
  - Index: `(carId, createdAt)`, `(status, createdAt)`.

Giá lưu `BigInt` VND (xe > 2,1 tỷ vượt Int32). Phân trang **keyset** (`cursor`) thay vì OFFSET để không chậm khi bảng lớn.

## 5. API

Mọi response JSON. Lỗi: `{ "error": { "code", "message", "details?" } }`.

| Method | Path | Quyền | Mô tả |
|---|---|---|---|
| GET | `/api/health` | public | kiểm tra app + DB |
| GET | `/api/cars?q&make&bodyType&fuel&minPrice&maxPrice&cursor&limit` | public | danh sách xe PUBLISHED, `{ items, nextCursor }` |
| GET | `/api/cars/:slug` | public | chi tiết xe + dealer |
| GET | `/api/catalog` | public, cache 5 phút | `{ brands: [{slug,name,country,listingCount}], bodyTypes: [{key,label,listingCount}] }` — gồm cả hãng chưa có xe |
| POST | `/api/cars` | admin | tạo xe |
| PATCH | `/api/cars/:slug` | admin | sửa xe / đổi status |
| POST | `/api/leads` | public, rate limit 5/phút/IP | gửi liên hệ / đặt lái thử |
| GET | `/api/leads?status&cursor` | admin | danh sách lead |

Admin: header `Authorization: Bearer <ADMIN_TOKEN>`.

## 6. Kiến trúc giao diện

- **Server Components** cho trang (SEO, nhanh, cache). Chỉ phần tương tác là Client Component: `CarViewer`, `LeadForm`, `Filters`.
- **3D**: `@react-three/fiber` + `drei`, tải động (`ssr:false`) chỉ ở trang chi tiết/hero → JS 3D không làm chậm trang danh sách.
  - Có `modelUrl` → `useGLTF` (Draco). Mesh sơn xe đặt tên material chứa `paint` để đổi màu.
  - Không có → xe dựng bằng primitive (luôn hiển thị được).
  - Điều khiển: xoay 360°, zoom giới hạn, tự xoay, bộ chọn màu.
- **Design tokens** là CSS variables trong `globals.css` → Antigravity map từ Figma sang 1 chỗ.
- Trang: `/` (hero 3D + xe nổi bật), `/cars` (lưới + lọc qua URL query), `/cars/[slug]` (viewer, thông số, form).

## 7. Vận hành

- `docker compose up -d` (Postgres) → `npm run db:migrate` → `npm run db:seed` → `npm run dev`.
- Production: `Dockerfile` (Next standalone), biến môi trường `DATABASE_URL`, `ADMIN_TOKEN`.
- `/api/health` cho load balancer. Log JSON ra stdout.

## 8. Ngoài phạm vi MVP (có chủ đích)

Thanh toán/đặt cọc, tài khoản người mua, yêu thích, chat realtime, trang admin UI (dùng API), đa ngôn ngữ, upload file (dùng S3 presigned URL ở giai đoạn 2).
