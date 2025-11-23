import prisma from "../../config/prisma.js";
import { Prisma } from "@prisma/client";
import { ensureStock } from "../stock/stock.service.js";
import { generateReceiptRef } from "../../utils/generateRef.js";

export async function createReceipt({ supplierId, warehouseId, notes, items, userId }) {
  try {
    const receipt = await prisma.$transaction(async (tx) => {
      const receiptNumber = await generateReceiptRef(tx);
      const r = await tx.receipt.create({
        data: { receiptNumber, supplierId: supplierId || null, warehouseId: warehouseId || null, createdById: userId, notes: notes || null },
      });
      if (Array.isArray(items)) {
        for (const it of items) {
          await tx.receiptItem.create({
            data: {
              receiptId: r.id,
              productId: it.productId,
              locationId: it.locationId,
              quantity: new Prisma.Decimal(it.quantity),
            },
          });
        }
      }
      return r;
    });
    return { success: true, data: receipt };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getReceipt(id) {
  try {
    const data = await prisma.receipt.findUnique({ where: { id: Number(id) }, include: { items: true, warehouse: true, partner: true, createdBy: true } });
    return { success: true, data };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function listReceipts() {
  try {
    const data = await prisma.receipt.findMany({ orderBy: { createdAt: "desc" }, include: { items: true } });
    return { success: true, data };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function validateReceipt(id, userId) {
  try {
    const result = await prisma.$transaction(async (tx) => {
      const r = await tx.receipt.findUnique({ where: { id: Number(id) }, include: { items: true } });
      if (!r) throw new Error("Receipt not found");
      for (const it of r.items) {
        const stock = await ensureStock(tx, it.productId, it.locationId);
        const newQty = new Prisma.Decimal(stock.quantity).plus(new Prisma.Decimal(it.quantity));
        const updated = await tx.stock.update({ where: { id: stock.id }, data: { quantity: newQty } });
        const product = await tx.product.findUnique({ where: { id: it.productId } });
        const unitCost = product?.costPrice ?? null;
        const totalCost = unitCost ? new Prisma.Decimal(unitCost).mul(new Prisma.Decimal(it.quantity)) : null;
        await tx.stockMove.create({
          data: {
            productId: it.productId,
            qty: new Prisma.Decimal(it.quantity),
            moveType: "RECEIPT",
            fromLocationId: null,
            toLocationId: it.locationId,
            referenceType: "Receipt",
            referenceId: r.id,
            performedById: userId || null,
            resultingQty: newQty,
            unitCost: unitCost,
            totalCost: totalCost,
          },
        });
      }
      const done = await tx.receipt.update({ where: { id: r.id }, data: { status: "Done" } });
      return done;
    });
    return { success: true, data: result };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}
