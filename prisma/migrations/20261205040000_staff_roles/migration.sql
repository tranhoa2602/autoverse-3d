-- Constant default: Postgres adds the column without rewriting the table.
CREATE TYPE "Role" AS ENUM ('CUSTOMER', 'SALES', 'ADMIN');
ALTER TABLE "Customer" ADD COLUMN "role" "Role" NOT NULL DEFAULT 'CUSTOMER';
