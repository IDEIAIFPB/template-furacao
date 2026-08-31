-- CreateEnum
CREATE TYPE "MovementType" AS ENUM ('ENTRY', 'EXIT');

-- CreateEnum
CREATE TYPE "MovementReason" AS ENUM ('PURCHASE', 'DONATION', 'RETURN', 'REQUEST', 'INTERNAL_CONSUMPTION', 'DISPOSAL', 'LOSS');

-- CreateTable
CREATE TABLE "movements" (
    "id" TEXT NOT NULL,
    "material_id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "type" "MovementType" NOT NULL,
    "reason" "MovementReason" NOT NULL,
    "quantity" INTEGER NOT NULL,
    "withdrawn_by" TEXT,
    "occurred_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "original_movement_id" TEXT,
    "reversal_justification" TEXT,

    CONSTRAINT "movements_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "movements_material_id_occurred_at_idx" ON "movements"("material_id", "occurred_at");

-- CreateIndex
CREATE INDEX "movements_user_id_idx" ON "movements"("user_id");

-- CreateIndex
CREATE INDEX "movements_original_movement_id_idx" ON "movements"("original_movement_id");

-- AddForeignKey
ALTER TABLE "movements" ADD CONSTRAINT "movements_material_id_fkey" FOREIGN KEY ("material_id") REFERENCES "materials"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "movements" ADD CONSTRAINT "movements_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "movements" ADD CONSTRAINT "movements_original_movement_id_fkey" FOREIGN KEY ("original_movement_id") REFERENCES "movements"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
