import { Prisma } from "@prisma/client";

function pad(n) {
  return String(n).padStart(4, "0");
}

function ym() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}${m}`;
}

export async function generateReceiptRef(tx) {
  const prefix = `REC-${ym()}`;
  const count = await tx.receipt.count({
    where: { receiptNumber: { startsWith: prefix } },
  });
  return `${prefix}-${pad(count + 1)}`;
}

export async function generateDeliveryRef(tx) {
  const prefix = `DEL-${ym()}`;
  const count = await tx.delivery.count({
    where: { deliveryNumber: { startsWith: prefix } },
  });
  return `${prefix}-${pad(count + 1)}`;
}

export async function generateTransferRef(tx) {
  const prefix = `TRF-${ym()}`;
  const count = await tx.transfer.count({
    where: { transferNumber: { startsWith: prefix } },
  });
  return `${prefix}-${pad(count + 1)}`;
}

export async function generateAdjustmentRef(tx) {
  const prefix = `ADJ-${ym()}`;
  const count = await tx.adjustment.count({
    where: { adjustmentNumber: { startsWith: prefix } },
  });
  return `${prefix}-${pad(count + 1)}`;
}
