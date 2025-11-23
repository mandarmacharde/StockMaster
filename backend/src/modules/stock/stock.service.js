import prisma from "../../config/prisma.js";
import { Prisma } from "@prisma/client";

export async function ensureStock(tx, productId, locationId) {
  const existing = await tx.stock.findUnique({ where: { productId_locationId: { productId, locationId } } });
  if (existing) return existing;
  return tx.stock.create({ data: { productId, locationId, quantity: new Prisma.Decimal(0) } });
}

export async function getStockByProduct(productId) {
  try {
    const items = await prisma.stock.findMany({ where: { productId: Number(productId) }, include: { location: true } });
    return { success: true, data: items };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getStockByLocation(locationId) {
  try {
    const items = await prisma.stock.findMany({ where: { locationId: Number(locationId) }, include: { product: true } });
    return { success: true, data: items };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getStockByWarehouse(warehouseId) {
  try {
    const locations = await prisma.location.findMany({ where: { warehouseId: Number(warehouseId), isDeleted: false } });
    const locationIds = locations.map(l => l.id);
    const items = await prisma.stock.findMany({ where: { locationId: { in: locationIds } }, include: { product: true, location: true } });
    return { success: true, data: items };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getLowStock() {
  try {
    const items = await prisma.stock.findMany({ include: { product: true, location: true } });
    const lows = items.filter(i => {
      const rl = i.product?.reorderLevel ? new Prisma.Decimal(i.product.reorderLevel) : new Prisma.Decimal(0);
      const qty = i.quantity ? new Prisma.Decimal(i.quantity) : new Prisma.Decimal(0);
      return qty.lessThan(rl);
    });
    return { success: true, data: lows };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}
