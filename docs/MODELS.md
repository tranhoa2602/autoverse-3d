# Model 3D cần tải từ Sketchfab

Tất cả đều giấy phép **CC Attribution** (được dùng thương mại, bắt buộc ghi công — đã có cột `modelCredit`).
Đăng nhập Sketchfab → mở link → **Download 3D Model** → chọn **glTF Binary (.glb)** → lưu vào `models-raw/<tên file>`.

| Xe (slug) | Lưu thành | Model | Tác giả | Dung lượng gốc |
|---|---|---|---|---|
| toyota-camry-2024 | `models-raw/toyota-camry-2024.glb` | [Toyota Camry 2020](https://sketchfab.com/3d-models/236a5a6e2fa6420fbdf641f4800cd544) | ItsDiyor | 17.7 MB |
| mazda-cx5-2022 | `models-raw/mazda-cx5-2022.glb` | [Mazda CX-5](https://sketchfab.com/3d-models/0ca0354c7b2a41bbb84c835ff046e8e5) | tnnv | 7.9 MB |
| ford-ranger-2023 | `models-raw/ford-ranger-2023.glb` | [Ford Ranger Wildtrak 2023](https://sketchfab.com/3d-models/87c0dae0d6d94de09d347ef7671eb8e8) | Nieve5677 | 35.2 MB |
| honda-civic-2024 | `models-raw/honda-civic-2024.glb` | [Honda civic](https://sketchfab.com/3d-models/ff844e296f214e709c0d0691d031c68b) | Aldios | 18.5 MB |
| kia-carnival-2023 | `models-raw/kia-carnival-2023.glb` | [2022 Kia Carnival](https://sketchfab.com/3d-models/d7c438d0d2d64ce092e396fa802d7830) | tonielpro520 | 46.9 MB |
| vinfast-vf8-2025 | — | Không có model VF 8 giấy phép thương mại; giữ xe dựng sẵn | — | — |

Sau khi tải xong, Claude nén (Draco + texture WebP 1024px, mục tiêu < 5 MB/xe), đưa vào `public/models/` và gắn `modelUrl` + `modelCredit`.

Trước khi chạy thật: mở từng link kiểm tra lại giấy phép (tác giả có thể đổi) và xem model có đúng đời xe không (Civic chưa rõ đời).
