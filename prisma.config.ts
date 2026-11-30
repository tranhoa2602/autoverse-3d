import { defineConfig } from "prisma/config";

// Prisma 7 no longer auto-loads .env; Node can.
try { process.loadEnvFile(); } catch {}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "node prisma/seed.ts" },
  // Not env(): that throws when unset, which breaks `prisma generate` in the Docker build (no DB there).
  // Commands that do need the DB (migrate, seed) still fail clearly on an empty URL.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
