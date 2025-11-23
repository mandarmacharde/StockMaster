import prisma from "../../config/prisma.js";
import { Prisma } from "@prisma/client";
import { generateDeliveryRef } from "../../utils/generateRef.js";

export async function createDelivery({ customerId, warehouseId, notes, items, userId }) {
  try {
    const delivery = await prisma.$transaction(async (tx) => {
      const deliveryNumber = await generateDeliveryRef(tx);
      const d = await tx.delivery.create({
        data: { deliveryNumber, customerId: customerId || null, warehouseId: warehouseId || null, createdById: userId, notes: notes || null },
      });
      if (Array.isArray(items)) {
        for (const it of items) {
          await tx.deliveryItem.create({
            data: {
              deliveryId: d.id,
              productId: it.productId,
              locationId: it.locationId,
              quantity: new Prisma.Decimal(it.quantity),
            },
          });
        }
      }
      return d;
    });
    return { success: true, data: delivery };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function validateDelivery(id, userId) {
  try {
    const result = await prisma.$transaction(async (tx) => {
      const d = await tx.delivery.findUnique({ where: { id: Number(id) }, include: { items: true } });
      if (!d) throw new Error("Delivery not found");
      for (const it of d.items) {
        const stock = await tx.stock.findUnique({ where: { productId_locationId: { productId: it.productId, locationId: it.locationId } } });
        const current = stock ? new Prisma.Decimal(stock.quantity) : new Prisma.Decimal(0);
        const qty = new Prisma.Decimal(it.quantity);
        if (current.lessThan(qty)) {
          throw new Error(`Insufficient stock for product ${it.productId} at location ${it.locationId}`);
        }
        const newQty = current.minus(qty);
        const updated = stock
          ? await tx.stock.update({ where: { id: stock.id }, data: { quantity: newQty } })
          : await tx.stock.create({ data: { productId: it.productId, locationId: it.locationId, quantity: newQty } });
        const product = await tx.product.findUnique({ where: { id: it.productId } });
        const unitCost = product?.costPrice ?? null;
        const totalCost = unitCost ? new Prisma.Decimal(unitCost).mul(qty) : null;
        await tx.stockMove.create({
          data: {
            productId: it.productId,
            qty,
            moveType: "DELIVERY",
            fromLocationId: it.locationId,
            toLocationId: null,
            referenceType: "Delivery",
            referenceId: d.id,
            performedById: userId || null,
            resultingQty: newQty,
            unitCost: unitCost,
            totalCost: totalCost,
          },
        });
      }
      const done = await tx.delivery.update({ where: { id: d.id }, data: { status: "Done" } });
      return done;
    });
    return { success: true, data: result };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getDelivery(id) {
  try {
    const data = await prisma.delivery.findUnique({
      where: { id: Number(id) },
      include: {
        items: { include: { product: true, location: true } },
        warehouse: true,
        partner: true,
        createdBy: true,
      },
    });
    return { success: true, data };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function listDeliveries() {
  try {
    const items = await prisma.delivery.findMany({
      orderBy: { createdAt: "desc" },
      include: { items: true, warehouse: true, partner: true },
    });
    return { success: true, data: items };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}
