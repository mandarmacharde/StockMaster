/*
  Warnings:

  - You are about to alter the column `previousQty` on the `Adjustment` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to alter the column `countedQty` on the `Adjustment` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to alter the column `difference` on the `Adjustment` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to drop the column `customer` on the `Delivery` table. All the data in the column will be lost.
  - You are about to alter the column `quantity` on the `DeliveryItem` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to drop the column `barcode` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `supplier` on the `Receipt` table. All the data in the column will be lost.
  - You are about to alter the column `quantity` on the `ReceiptItem` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to alter the column `quantity` on the `Stock` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to alter the column `qty` on the `StockMove` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to alter the column `resultingQty` on the `StockMove` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.
  - You are about to alter the column `quantity` on the `TransferItem` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Decimal(15,3)`.

*/
-- CreateEnum
CREATE TYPE "PartnerType" AS ENUM ('SUPPLIER', 'CUSTOMER', 'BOTH');

-- AlterEnum
ALTER TYPE "DeliveryStatus" ADD VALUE 'Waiting';

-- AlterEnum
ALTER TYPE "TransferStatus" ADD VALUE 'Waiting';

-- DropIndex
DROP INDEX "DeliveryItem_deliveryId_idx";

-- DropIndex
DROP INDEX "DeliveryItem_locationId_idx";

-- DropIndex
DROP INDEX "DeliveryItem_productId_idx";

-- DropIndex
DROP INDEX "ReceiptItem_locationId_idx";

-- DropIndex
DROP INDEX "ReceiptItem_productId_idx";

-- DropIndex
DROP INDEX "ReceiptItem_receiptId_idx";

-- DropIndex
DROP INDEX "Stock_locationId_idx";

-- AlterTable
ALTER TABLE "Adjustment" ALTER COLUMN "previousQty" SET DATA TYPE DECIMAL(15,3),
ALTER COLUMN "countedQty" SET DATA TYPE DECIMAL(15,3),
ALTER COLUMN "difference" SET DATA TYPE DECIMAL(15,3);

-- AlterTable
ALTER TABLE "Delivery" DROP COLUMN "customer",
ADD COLUMN     "customerId" INTEGER;

-- AlterTable
ALTER TABLE "DeliveryItem" ALTER COLUMN "quantity" SET DATA TYPE DECIMAL(15,3);

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "barcode",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "imageUrl" TEXT,
ALTER COLUMN "reorderLevel" SET DEFAULT 0,
ALTER COLUMN "reorderLevel" SET DATA TYPE DECIMAL(15,3);

-- AlterTable
ALTER TABLE "Receipt" DROP COLUMN "supplier",
ADD COLUMN     "supplierId" INTEGER;

-- AlterTable
ALTER TABLE "ReceiptItem" ALTER COLUMN "quantity" SET DATA TYPE DECIMAL(15,3);

-- AlterTable
ALTER TABLE "Stock" ALTER COLUMN "quantity" SET DEFAULT 0,
ALTER COLUMN "quantity" SET DATA TYPE DECIMAL(15,3);

-- AlterTable
ALTER TABLE "StockMove" ALTER COLUMN "qty" SET DATA TYPE DECIMAL(15,3),
ALTER COLUMN "resultingQty" SET DATA TYPE DECIMAL(15,3);

-- AlterTable
ALTER TABLE "TransferItem" ALTER COLUMN "quantity" SET DATA TYPE DECIMAL(15,3);

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "otpExpiresAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "Partner" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "type" "PartnerType" NOT NULL DEFAULT 'BOTH',
    "address" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Partner_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Receipt" ADD CONSTRAINT "Receipt_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Partner"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Delivery" ADD CONSTRAINT "Delivery_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Partner"("id") ON DELETE SET NULL ON UPDATE CASCADE;
