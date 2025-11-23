import prisma from "../../config/prisma.js";

function toCsv(rows, headers) {
  const h = headers.join(",");
  const b = rows.map(r => headers.map(k => JSON.stringify(r[k] ?? "")).join(",")).join("\n");
  return `${h}\n${b}`;
}

export async function exportProducts() {
  const items = await prisma.product.findMany({ where: { isDeleted: false }, orderBy: { createdAt: "desc" } });
  const rows = items.map(p => ({ id: p.id, name: p.name, sku: p.sku, uom: p.uom, reorderLevel: String(p.reorderLevel ?? ""), costPrice: String(p.costPrice ?? ""), sellPrice: String(p.sellPrice ?? "") }));
  return toCsv(rows, ["id", "name", "sku", "uom", "reorderLevel", "costPrice", "sellPrice"]);
}

export async function exportStock() {
  const items = await prisma.stock.findMany({ include: { product: true, location: true } });
  const rows = items.map(s => ({ productId: s.productId, productName: s.product?.name, locationId: s.locationId, locationName: s.location?.name, quantity: String(s.quantity ?? "") }));
  return toCsv(rows, ["productId", "productName", "locationId", "locationName", "quantity"]);
}

export async function exportLedger() {
  const items = await prisma.stockMove.findMany({ orderBy: { createdAt: "desc" }, include: { product: true, fromLocation: true, toLocation: true } });
  const rows = items.map(m => ({ id: m.id, product: m.product?.name, qty: String(m.qty ?? ""), moveType: m.moveType, fromLocation: m.fromLocation?.name ?? "", toLocation: m.toLocation?.name ?? "", resultingQty: String(m.resultingQty ?? ""), unitCost: String(m.unitCost ?? ""), totalCost: String(m.totalCost ?? ""), createdAt: m.createdAt.toISOString() }));
  return toCsv(rows, ["id", "product", "qty", "moveType", "fromLocation", "toLocation", "resultingQty", "unitCost", "totalCost", "createdAt"]);
}
