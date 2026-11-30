# Brief cho Antigravity — Thiết kế Figma (Giai đoạn 1)

> **Cập nhật:** Claude đã làm bản redesign đầu tiên trong code (dark showroom, cam–đỏ gradient, font Unbounded + Be Vietnam Pro, GSAP + Lenis). Antigravity **dựng lại bản này trên Figma làm điểm xuất phát**, rồi đề xuất cải tiến (bố cục, ảnh, chuyển động, component React Bits / 21st.dev). Chuyển động hiện có nằm ở `src/components/motion/` (`SmoothScroll`, `Reveal`, `HeroTitle`) — tái sử dụng thay vì viết mới.

Bạn (Antigravity) phụ trách giao diện. **Giai đoạn 1: chỉ thiết kế trên Figma.** Không sửa code cho tới khi chủ dự án duyệt thiết kế. Sau khi duyệt → làm các task ở Giai đoạn 2 bên dưới (Claude phân công).

Đọc trước: `docs/ARCHITECTURE.md` (mục 6 — Kiến trúc giao diện).

## Sản phẩm

**AutoVerse 3D** — sàn mua bán xe hơi, người mua xoay xe 3D 360°, đổi màu sơn, đặt lái thử. Cảm giác: showroom cao cấp, tối, nhiều khoảng trống, xe là nhân vật chính.

## Giai đoạn 1 — Deliverables trên Figma

1. **Design tokens** (Variables trong Figma, đặt tên khớp CSS hiện có trong `src/app/globals.css`):
   `--bg, --surface, --surface-2, --text, --muted, --accent, --accent-contrast, --border, --danger, --radius, --font-sans, --font-display`. Cho cả spacing scale (4/8/12/16/24/32/48/64) và type scale.
2. **Components** (có đủ state: default / hover / focus / disabled / loading / error):
   Header, Footer, Button (primary/secondary/ghost), Input, Select, Textarea, CarCard, FilterBar, ColorSwatch, SpecTable, LeadForm (tab Liên hệ / Lái thử), Badge (Mới / Đã qua sử dụng / Đã bán), EmptyState, Toast.
3. **Màn hình** — desktop 1440 và mobile 390:
   - `/` Trang chủ: hero có khung canvas 3D (xe tự xoay), CTA "Xem xe", lưới xe nổi bật.
   - `/cars` Danh sách: FilterBar (hãng, kiểu dáng, nhiên liệu, khoảng giá, ô tìm kiếm), lưới CarCard, nút "Tải thêm", empty state.
   - `/cars/[slug]` Chi tiết: viewer 3D chiếm ~60% chiều ngang (mobile: full width, cao 60vh), dải ColorSwatch, giá, thông số, thông tin đại lý, LeadForm, trạng thái gửi thành công/lỗi.
   - Trạng thái loading của viewer 3D (skeleton + %).
4. **Prototype** luồng: Trang chủ → Danh sách → Chi tiết → đổi màu → gửi đặt lái thử → thành công.
5. **Danh sách component hiệu ứng** chọn từ [React Bits](https://reactbits.dev) và [21st.dev](https://21st.dev), ghi vào `docs/design/components.md`: tên, link, dùng ở màn hình nào, lý do. Tối đa ~6 cái, ưu tiên bản **TS + CSS** (dự án không dùng Tailwind; component bắt buộc cần Tailwind thì ghi chú để Claude quyết). Chủ dự án duyệt danh sách này cùng thiết kế.

## Ràng buộc kỹ thuật (bắt buộc)

- Viewer 3D là **một khung `<canvas>` hình chữ nhật**; mọi nút điều khiển (màu, reset góc nhìn) đặt **ngoài** hoặc **overlay HTML** lên canvas — không vẽ UI bên trong cảnh 3D.
- Chỉ dữ liệu có trong DB (xem mục 4 ARCHITECTURE): hãng, mẫu, năm, giá VND, km, kiểu dáng, nhiên liệu, hộp số, tình trạng, màu (hex), mô tả, 1 ảnh, đại lý. Không thiết kế tính năng ngoài phạm vi (giỏ hàng, thanh toán, đăng nhập người mua, chat).
- Giá hiển thị dạng `1.250.000.000 ₫`.
- Tương phản WCAG AA, vùng chạm ≥ 44px, focus ring nhìn rõ.
- Font: 1 font hiển thị + 1 font nội dung, đều có trên Google Fonts và hỗ trợ tiếng Việt.

**Bàn giao giai đoạn 1**: link Figma (quyền xem) + ảnh export các màn hình vào `docs/design/`. Báo chủ dự án để duyệt.

---

## Giai đoạn 2 — Sau khi được duyệt (task từ Claude)

Làm theo thứ tự; mỗi task 1 commit. **Không đổi** `src/app/api/**`, `src/lib/**`, `prisma/**` (phần của Claude). Cần API mới → ghi vào `docs/REQUESTS.md`.

| # | Task | File | Xong khi |
|---|---|---|---|
| A1 | Map tokens Figma → CSS variables | `src/app/globals.css` | Màu/font/spacing khớp Figma |
| A2 | Header/Footer theo thiết kế | `src/app/layout.tsx` | Khớp desktop + mobile |
| A3 | CarCard, Badge | `src/components/CarCard.tsx` | Khớp Figma, ảnh có `alt` |
| A4 | FilterBar | `src/components/Filters.tsx` | Vẫn dùng query URL như hiện tại |
| A5 | Trang chi tiết: layout, ColorSwatch overlay, SpecTable | `src/app/cars/[slug]/page.tsx`, `src/components/CarViewer.tsx` (chỉ phần HTML/CSS overlay) | Đổi màu vẫn hoạt động |
| A6 | LeadForm + trạng thái thành công/lỗi | `src/components/LeadForm.tsx` | Giữ nguyên payload gửi `/api/leads` |
| A7 | Hero trang chủ + loading viewer | `src/app/page.tsx` | Lighthouse mobile Performance ≥ 80 |
| A7b | Thêm các component React Bits / 21st.dev đã duyệt | `src/components/fx/` | Chỉ đúng danh sách đã duyệt, mỗi cái có fallback `prefers-reduced-motion` |
| A8 | Rà a11y (bàn phím, contrast) | toàn bộ UI | Không lỗi axe mức serious |

### Đợt 2 — Hãng xe & loại xe (giao ngày 2026-11-30)

Mục tiêu: người mua duyệt được theo **mọi hãng** và **mọi kiểu dáng**, kể cả hãng chưa có xe đăng bán (hiện "Sắp có").
Dữ liệu lấy từ `GET /api/catalog` (task C1 của Claude, xem dưới) — trả về `{ brands: [{ slug, name, country, listingCount }], bodyTypes: [{ key, label, listingCount }] }`. Trong lúc chờ C1, dựng UI với dữ liệu giả cùng shape.

| # | Task | File | Xong khi |
|---|---|---|---|
| ✅ A9 | Section "Hãng xe" ở trang chủ: lưới hãng, có ô tìm hãng, số xe đang bán mỗi hãng | `src/app/page.tsx`, `src/components/BrandGrid.tsx` | Bấm hãng → `/cars?make=<name>`; hãng 0 xe hiện "Sắp có", không bấm được |
| ✅ A10 | Section "Kiểu dáng": Sedan, SUV, Hatchback, Bán tải, Coupe, MPV với hình silhouette tự vẽ (SVG) | `src/components/BodyTypeStrip.tsx` | Bấm → `/cars?bodyType=<KEY>` |
| ✅ A11 | Trang `/brands` liệt kê toàn bộ hãng nhóm theo quốc gia | `src/app/brands/page.tsx` | Có trên menu header, mobile 2 cột |
| ✅ A12 | FilterBar: ô "Hãng" thành combobox có tìm kiếm (danh sách hãng dài); chip hiển thị bộ lọc đang bật, bấm × để bỏ | `src/components/Filters.tsx` | Vẫn là GET form, chạy được khi tắt JS |

Quy tắc: **không dùng logo hãng** (thương hiệu đã đăng ký) — dùng tên hãng dạng chữ (wordmark) theo font của site. Dòng ghi công ảnh/model (`imageCredit`, `modelCredit`) ở trang chi tiết **phải giữ** khi đổi layout (giấy phép CC BY bắt buộc).

**A9–A12 Claude đã làm luôn (2026-11-30)** — Antigravity chỉ cần review/tinh chỉnh visual theo Figma: `BrandGrid.tsx`, `BodyTypeStrip.tsx`, `app/brands/page.tsx`, `Filters.tsx` (ô hãng dùng `<datalist>` của trình duyệt để giữ chạy được khi tắt JS).

**Phần của Claude:** C1 — ✅ **đã xong** (2026-11-30). `GET /api/catalog` chạy thật, 43 hãng / 10 quốc gia, `country` là tên tiếng Việt (VD "Nhật Bản") để nhóm A11. Bỏ dữ liệu giả, gọi API này.

### Đợt 3 — 6 mẫu xe mới (giao ngày 2026-11-30)

Claude đã thêm 6 xe có model 3D (Range Rover Evoque, Acura NSX, BMW M3, Ford F-150 Raptor, Lamborghini Revuelto, Toyota Hilux 2026) → sàn có 12 xe, 10 hãng, giá từ ~0,7 tỷ tới ~44 tỷ. Danh sách và giấy phép: `docs/MODELS.md`.

| # | Task | File | Xong khi |
|---|---|---|---|
| A13 | Section "Bộ sưu tập 3D" ở trang chủ: carousel các xe có `modelUrl`, mỗi slide là `CarViewer` thu nhỏ (chỉ mount viewer của slide đang hiện — không mount 12 canvas cùng lúc) | `src/components/ModelCarousel.tsx` | Mobile vuốt được; Lighthouse mobile Performance không tụt quá 5 điểm |
| A14 | Badge "Xem 3D" trên `CarCard` cho xe có `modelUrl`; badge phân khúc theo giá (Phổ thông < 1 tỷ, Cao cấp 1–5 tỷ, Siêu xe > 5 tỷ) | `src/components/CarCard.tsx` | Badge đọc được bằng screen reader |
| A15 | Trang chi tiết: khối thông số dạng nhóm (Động cơ & vận hành / Kích thước / Tiện nghi) — hiện chỉ có 6 trường DB; nhóm nào chưa có dữ liệu thì ẩn | `src/app/cars/[slug]/page.tsx` | Không bịa số liệu; nếu cần trường mới → ghi `docs/REQUESTS.md` |
| A16 | Ảnh card cho xe chưa có ảnh: dùng ảnh chụp từ chính viewer 3D (render một lần, lưu WebP vào `public/thumbs/<slug>.webp`) | script + `CarCard` | 12/12 card có ảnh, không dùng ảnh ngoài chưa rõ giấy phép |

**Phần của Claude (đã làm trong đợt này):** lọc giấy phép 17 file, nén 6 model, gắn vật liệu sơn, thêm 6 tin đăng (hãng, đời, giá tham khảo, thông số, mô tả, ghi công CC BY).

Thư viện animation đã cài sẵn: `gsap` + `@gsap/react` (`useGSAP`), `lenis` (smooth scroll, nhớ import `lenis/dist/lenis.css`). Component từ React Bits / 21st.dev: chỉ thêm đúng component cần dùng, tôn trọng `prefers-reduced-motion`.

Kiểm tra trước khi bàn giao mỗi task: `npm run typecheck && npm test && npm run build`.
