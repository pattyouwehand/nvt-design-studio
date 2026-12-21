-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "lastReconciledAt" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "Order_status_lastReconciledAt_id_idx" ON "Order"("status", "lastReconciledAt", "id");
