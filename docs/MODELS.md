# Model 3D cần tải từ Sketchfab

Tất cả đều giấy phép **CC Attribution** (được dùng thương mại, bắt buộc ghi công — đã có cột `modelCredit`).
Đăng nhập Sketchfab → mở link → **Download 3D Model** → chọn **glTF Binary (.glb)** → lưu vào `models-raw/<tên file>`.

| Xe (slug) | Lưu thành | Model | Tác giả | Dung lượng gốc |
|---|---|---|---|---|
| toyota-camry-2024 | `models-raw/toyota-camry-2024.glb` | [Toyota Camry 2020](https://sketchfab.com/3d-models/236a5a6e2fa6420fbdf641f4800cd544) | ItsDiyor | 17.7 MB |
| mazda-cx5-2022 | `models-raw/mazda-cx5-2022.glb` | [Mazda CX-5](https://sketchfab.com/3d-models/0ca0354c7b2a41bbb84c835ff046e8e5) | tnnv | 7.9 MB |
| ford-ranger-2023 | — | Đã loại: file chứa tên asset "desirefx.me" (nghi up lại model trả phí), không có màu | — | — |
| honda-civic-2024 | `models-raw/honda-civic-2024.glb` | [Honda civic](https://sketchfab.com/3d-models/ff844e296f214e709c0d0691d031c68b) | Aldios | 18.5 MB |
| kia-carnival-2023 | `models-raw/kia-carnival-2023.glb` | [2022 Kia Carnival](https://sketchfab.com/3d-models/d7c438d0d2d64ce092e396fa802d7830) | tonielpro520 | 46.9 MB |
| vinfast-vf8-2025 | — | Không có model VF 8 giấy phép thương mại; giữ xe dựng sẵn | — | — |

Sau khi tải xong, Claude nén (Draco + texture WebP 1024px, mục tiêu < 5 MB/xe), đưa vào `public/models/` và gắn `modelUrl` + `modelCredit`.

Trước khi chạy thật: mở từng link kiểm tra lại giấy phép (tác giả có thể đổi) và xem model có đúng đời xe không (Civic chưa rõ đời).

## Trạng thái (2026-11-30)

Đã tải, nén (`node scripts/optimize-models.mjs`) và gắn: Mazda CX-5 (0.7 MB), Toyota Camry (4.1 MB), Honda Civic (0.8 MB, đời 10), Kia Carnival (2.2 MB). Ranger và VF 8 dùng xe dựng sẵn.

## Đợt 2 (2026-11-30) — 17 file người dùng thêm vào `models-raw/`

Giấy phép đọc từ `asset.extras` trong chính file GLB (Sketchfab ghi sẵn).

**Đã dùng (CC BY 4.0):** Lamborghini Revuelto (ALIEEEN, 0.8 MB, xe đại diện trang chủ), Range Rover Evoque 2023 (twr422, 5.1 MB), Acura NSX (Nieve5677, 4.1 MB), BMW M3 G80 (Nieve5677, 3.3 MB), Ford F-150 Raptor (Nieve5677, 5.6 MB), Toyota Hilux 2026 (GARAGISTA, 1.4 MB).

**Không dùng — CC BY-NC-SA (cấm thương mại):** 2010 BMW X6 M, 2022 Apollo Project Evo, 2022 BMW G82 M4 ADRO, BMW M4 Modified Widebody (VTX), 2023 Lexus LS 500h, 2025 Lexus ES 300h, 2025 Lexus NX 350h, 2025 Toyota Camry XV80, 2025 Toyota Fortuner, 2024 Ford F-150 Raptor R.

**Không dùng — nhãn CC BY nhưng nghi trích từ game:** 2022 Acura NSX Type S (tên node kiểu Forza `_lodA_…RewardRecycled`), BMW M4 Widebody Modified của VTDAT23 (trùng tên vật liệu `…TNR…` với bản NC của VTX).

Lưu ý: Nieve5677 cũng là người up model Ranger bị loại; 3 model của họ ở trên không có dấu hiệu lậu trong file, nhưng nên kiểm tra lại trước khi chạy thật.

## Cách thêm model 3D cho một xe (từ 2026-11-30)

1. Tìm `slug` của xe trong `prisma/data/cars.ts` (VD `hyundai-santa-fe-2026`).
2. Tải file GLB từ Sketchfab, lưu thành `models-raw/<slug>.glb`.
3. Chạy:
   ```
   node scripts/optimize-models.mjs <slug>
   npm run db:seed
   ```
   Script tự làm: đọc giấy phép trong file (**từ chối** NC/ND hoặc không rõ giấy phép), quét dấu hiệu model lậu/trích từ game, tự đoán vật liệu sơn, nén Draco + WebP, ghi ghi công vào `prisma/data/model-credits.json`. Seed tự gắn `modelUrl` + ghi công cho xe đúng slug.
4. Nếu script in `sơn: KHÔNG TÌM THẤY` hoặc đoán sai (đổi màu không ăn), thêm tên vật liệu đúng vào bảng `PAINT` trong `scripts/optimize-models.mjs` rồi chạy lại bước 3.
5. Ảnh thẻ xe: `npm run dev` → mở `http://localhost:3000/dev/thumbs` → chờ chữ `DONE`. Trang render ảnh từ chính model 3D vào `public/thumbs/<slug>.webp` (thẻ xe tự dùng nếu xe chưa có ảnh thật).

## Tìm slug của xe

Slug là phần cuối URL trang xe, VD `/cars/vinfast-vf-9-2023` → `vinfast-vf-9-2023`. Hoặc tìm trong `prisma/data/cars-vn.ts` (xe mới theo bảng giá) và `prisma/data/cars.ts` (xe demo/đã qua sử dụng).

## Cập nhật bảng giá hằng tháng

1. Lưu bảng giá VnExpress V-CAR (markdown, cùng cột) vào `scripts/data/vnexpress-vcar-<yyyy-mm>.md`.
2. `node scripts/import-prices.mjs scripts/data/vnexpress-vcar-<yyyy-mm>.md > prisma/data/cars-vn.ts`
3. `npm test` (kiểm tra dữ liệu) → `npm run db:seed`. Xe không còn trong bảng giá được ẩn (DRAFT), không xoá.
Lưu ý: slug có năm đời xe; khi hãng ra đời mới, slug đổi → model 3D cũ cần đổi tên file theo slug mới.
