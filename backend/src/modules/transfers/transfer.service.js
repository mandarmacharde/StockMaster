import prisma from "../../config/prisma.js";
import { Prisma } from "@prisma/client";
import { ensureStock } from "../stock/stock.service.js";
import { generateTransferRef } from "../../utils/generateRef.js";

export async function createTransfer({ fromLocationId, toLocationId, notes, items, userId }) {
  try {
    const transfer = await prisma.$transaction(async (tx) => {
      const transferNumber = await generateTransferRef(tx);
      const t = await tx.transfer.create({
        data: { transferNumber, fromLocationId, toLocationId, createdById: userId, notes: notes || null },
      });
      if (Array.isArray(items)) {
        for (const it of items) {
          await tx.transferItem.create({
            data: {
              transferId: t.id,
              productId: it.productId,
              quantity: new Prisma.Decimal(it.quantity),
            },
          });
        }
      }
      return t;
    });
    return { success: true, data: transfer };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function validateTransfer(id, userId) {
  try {
    const result = await prisma.$transaction(async (tx) => {
      const t = await tx.transfer.findUnique({ where: { id: Number(id) }, include: { items: true } });
      if (!t) throw new Error("Transfer not found");
      for (const it of t.items) {
        const src = await ensureStock(tx, it.productId, t.fromLocationId);
        const dst = await ensureStock(tx, it.productId, t.toLocationId);
        const qty = new Prisma.Decimal(it.quantity);
        const srcQty = new Prisma.Decimal(src.quantity);
        if (srcQty.lessThan(qty)) {
          throw new Error(`Insufficient stock for product ${it.productId} at location ${t.fromLocationId}`);
        }
        const newSrcQty = srcQty.minus(qty);
        const newDstQty = new Prisma.Decimal(dst.quantity).plus(qty);
        await tx.stock.update({ where: { id: src.id }, data: { quantity: newSrcQty } });
        await tx.stock.update({ where: { id: dst.id }, data: { quantity: newDstQty } });
        const product = await tx.product.findUnique({ where: { id: it.productId } });
        const unitCost = product?.costPrice ?? null;
        const totalCost = unitCost ? new Prisma.Decimal(unitCost).mul(qty) : null;
        await tx.stockMove.create({
          data: {
            productId: it.productId,
            qty,
            moveType: "TRANSFER",
            fromLocationId: t.fromLocationId,
            toLocationId: t.toLocationId,
            referenceType: "Transfer",
            referenceId: t.id,
            performedById: userId || null,
            resultingQty: newDstQty,
            unitCost: unitCost,
            totalCost: totalCost,
          },
        });
      }
      const done = await tx.transfer.update({ where: { id: t.id }, data: { status: "Done" } });
      return done;
    });
    return { success: true, data: result };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getTransfer(id) {
  try {
    const data = await prisma.transfer.findUnique({
      where: { id: Number(id) },
      include: {
        items: { include: { product: true } },
        fromLocation: true,
        toLocation: true,
        createdBy: true,
      },
    });
    return { success: true, data };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function listTransfers() {
  try {
    const data = await prisma.transfer.findMany({
      orderBy: { createdAt: "desc" },
      include: { items: true, fromLocation: true, toLocation: true, createdBy: true },
    });
    return { success: true, data };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}
