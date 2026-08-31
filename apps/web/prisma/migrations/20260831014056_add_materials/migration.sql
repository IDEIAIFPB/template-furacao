-- CreateEnum
CREATE TYPE "MaterialCategory" AS ENUM ('PERISHABLE', 'IT_COMPONENT', 'COMMON_USE', 'CLEANING', 'TOOL');

-- CreateEnum
CREATE TYPE "UnitOfMeasure" AS ENUM ('UNIT', 'BOX', 'PACKAGE', 'REAM', 'METER', 'LITER');

-- CreateTable
CREATE TABLE "materials" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "normalized_name" TEXT NOT NULL,
    "description" TEXT,
    "category" "MaterialCategory" NOT NULL,
    "unit" "UnitOfMeasure" NOT NULL,
    "storage_location" TEXT NOT NULL,
    "notes" TEXT,
    "minimum_stock" INTEGER,
    "manufacture_date" DATE,
    "expiration_date" DATE,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "materials_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "materials_code_key" ON "materials"("code");

-- CreateIndex
CREATE UNIQUE INDEX "materials_normalized_name_key" ON "materials"("normalized_name");

-- CreateIndex
CREATE INDEX "materials_category_idx" ON "materials"("category");

-- CreateIndex
CREATE INDEX "materials_expiration_date_idx" ON "materials"("expiration_date");
