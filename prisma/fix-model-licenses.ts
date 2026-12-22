// Removes non-commercial 3D models and corrects credits in an existing database, touching only modelUrl and
// modelCredit. Unlike db:seed it keeps prices, statuses and cars added in /admin.
// Preview: npm run models:fix-licenses. Write: npm run models:fix-licenses -- --apply
import { PrismaPg } from "@prisma/adapter-pg";
import { licenseFix } from "./data/model-license.ts";
import { PrismaClient } from "../src/generated/prisma/client.ts";

try { process.loadEnvFile(); } catch {}
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("Thiếu DATABASE_URL");
  process.exit(1);
}
const apply = process.argv.includes("--apply");
const { host, pathname } = new URL(url);
console.log(`Database: ${host}${pathname}`);

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) });
try {
  const cars = await db.car.findMany({ select: { id: true, slug: true, modelUrl: true, modelCredit: true, imageUrl: true } });
  const fixes = cars.flatMap((car) => {
    const data = licenseFix(car);
    return data ? [{ car, data }] : [];
  });
  const removed = fixes.filter((f) => !f.data.modelUrl);
  console.log(`${cars.length} xe: gỡ 3D ${removed.length}, sửa tác giả ${fixes.length - removed.length}, giữ nguyên ${cars.length - fixes.length}`);
  const bare = removed.filter((f) => !f.car.imageUrl).map((f) => f.car.slug);
  if (bare.length) console.log(`Không còn 3D và chưa có ảnh: ${bare.join(", ")}`);
  if (apply) {
    await db.$transaction(fixes.map(({ car, data }) => db.car.update({ where: { id: car.id }, data })));
    console.log("Đã ghi.");
  } else {
    console.log("Chỉ xem trước, chưa ghi gì. Thêm -- --apply để ghi.");
  }
} finally {
  await db.$disconnect();
}
