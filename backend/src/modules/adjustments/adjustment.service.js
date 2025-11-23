import prisma from "../../config/prisma.js";
import { Prisma } from "@prisma/client";
import { ensureStock } from "../stock/stock.service.js";
import { generateAdjustmentRef } from "../../utils/generateRef.js";

export async function createAdjustment({ productId, locationId, countedQty, reason, userId }) {
  try {
    const result = await prisma.$transaction(async (tx) => {
      const stock = await ensureStock(tx, productId, locationId);
      const previousQty = new Prisma.Decimal(stock.quantity);
      const counted = new Prisma.Decimal(countedQty);
      const difference = counted.minus(previousQty);
      const adjustmentNumber = await generateAdjustmentRef(tx);
      const adj = await tx.adjustment.create({
        data: {
          adjustmentNumber,
          productId,
          locationId,
          previousQty,
          countedQty: counted,
          difference,
          reason: reason || null,
          createdById: userId,
        },
      });

      await tx.stock.update({ where: { id: stock.id }, data: { quantity: counted } });
      const product = await tx.product.findUnique({ where: { id: productId } });
      const unitCost = product?.costPrice ?? null;
      const totalCost = unitCost ? new Prisma.Decimal(unitCost).mul(difference.abs()) : null;
      await tx.stockMove.create({
        data: {
          productId,
          qty: difference,
          moveType: "ADJUSTMENT",
          fromLocationId: difference.isNegative() ? locationId : null,
          toLocationId: difference.isPositive() ? locationId : null,
          referenceType: "Adjustment",
          referenceId: adj.id,
          performedById: userId || null,
          resultingQty: counted,
          unitCost: unitCost,
          totalCost: totalCost,
        },
      });
      return adj;
    });
    return { success: true, data: result };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function listAdjustments() {
  try {
    const data = await prisma.adjustment.findMany({
      orderBy: { createdAt: "desc" },
      include: { product: true, location: true, createdBy: true },
    });
    return { success: true, data };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getAdjustment(id) {
  try {
    const data = await prisma.adjustment.findUnique({
      where: { id: Number(id) },
      include: { product: true, location: true, createdBy: true },
    });
    return { success: true, data };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}
