# AutoVerse 3D

Sàn mua bán xe hơi với trình xem 3D. Next.js 16 + React Three Fiber + PostgreSQL (Prisma 7).

- Kiến trúc, schema, API: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Brief thiết kế cho Antigravity: [docs/ANTIGRAVITY_BRIEF.md](docs/ANTIGRAVITY_BRIEF.md)

## Chạy local

```powershell
copy .env.example .env   # rồi đặt ADMIN_TOKEN (>= 16 ký tự)
npm install
npm run db:up            # Postgres qua Docker
npm run db:migrate
npm run db:seed
npm run dev              # http://localhost:3000
```

Kiểm tra: `npm run typecheck && npm test && npm run build`

## Admin API (ví dụ)

```powershell
curl -X PATCH http://localhost:3000/api/cars/mazda-cx5-2022 -H "Authorization: Bearer $env:ADMIN_TOKEN" -H "Content-Type: application/json" -d '{\"status\":\"SOLD\"}'
```

## Production

```powershell
docker build -t autoverse .
docker run -p 3000:3000 -e DATABASE_URL=... -e ADMIN_TOKEN=... autoverse
```

Chạy `npm run db:deploy` (prisma migrate deploy) trước mỗi lần deploy. Đặt CDN phía trước để tận dụng header `s-maxage` của API GET.

## Mô hình 3D

`Car.modelUrl` trỏ tới file `.glb` trên CDN. Material sơn xe phải có chữ `paint` trong tên để đổi màu hoạt động. Không có `modelUrl` → hiển thị xe dựng sẵn.
