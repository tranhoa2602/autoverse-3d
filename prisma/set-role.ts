import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

// Grants staff access to an existing account (there is no in-app way to promote yourself):
//   npm run admin:role -- someone@example.com ADMIN     (or SALES, or CUSTOMER to revoke)
try { process.loadEnvFile(); } catch {}
const [email, role] = process.argv.slice(2);
if (!email || !["CUSTOMER", "SALES", "ADMIN"].includes(role)) {
  console.error("Cách dùng: npm run admin:role -- <email> <ADMIN|SALES|CUSTOMER>");
  process.exit(1);
}
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const res = await db.customer.updateMany({ where: { email: email.trim().toLowerCase() }, data: { role: role as "ADMIN" } });
console.log(res.count ? `Đã đặt ${email} thành ${role}.` : `Không có tài khoản ${email}. Đăng ký trên website trước.`);
await db.$disconnect();
process.exit(res.count ? 0 : 1);
