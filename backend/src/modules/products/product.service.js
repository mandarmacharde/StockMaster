import prisma from "../../config/prisma.js";
import { Prisma } from "@prisma/client";

function makeSKU(name) {
  const base = (name || "PROD").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${base}-${rand}`;
}

async function ensureUniqueSKU(sku) {
  let candidate = sku || makeSKU(sku);
  let i = 1;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const exists = await prisma.product.findUnique({ where: { sku: candidate } });
    if (!exists) return candidate;
    candidate = `${sku}-${i++}`;
  }
}

export async function createProduct({ name, sku, description, imageUrl, categoryId, uom, reorderLevel, costPrice, sellPrice, userId }) {
  try {
    const finalSku = await ensureUniqueSKU(sku || makeSKU(name));
    const data = {
      name,
      sku: finalSku,
      description: description || null,
      imageUrl: imageUrl || null,
      categoryId: categoryId || null,
      uom: uom || null,
      reorderLevel: reorderLevel != null ? new Prisma.Decimal(reorderLevel) : new Prisma.Decimal(0),
      costPrice: costPrice != null ? new Prisma.Decimal(costPrice) : null,
      sellPrice: sellPrice != null ? new Prisma.Decimal(sellPrice) : null,
      createdById: userId || null,
    };
    const product = await prisma.product.create({ data });
    return { success: true, data: product };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}

export async function updateProduct(id, payload, userId) {
  try {
    const data = { ...payload };
    if (data.reorderLevel != null) data.reorderLevel = new Prisma.Decimal(data.reorderLevel);
    if (data.costPrice != null) data.costPrice = new Prisma.Decimal(data.costPrice);
    if (data.sellPrice != null) data.sellPrice = new Prisma.Decimal(data.sellPrice);
    data.updatedById = userId || null;
    const product = await prisma.product.update({ where: { id: Number(id) }, data });
    return { success: true, data: product };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}

export async function softDeleteProduct(id) {
  try {
    const product = await prisma.product.update({ where: { id: Number(id) }, data: { isDeleted: true, isActive: false } });
    return { success: true, data: product };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}

export async function listProducts({ q, categoryId, active, skip = 0, take = 50 }) {
  try {
    const where = { isDeleted: false };
    if (q) where.OR = [{ name: { contains: q, mode: "insensitive" } }, { sku: { contains: q, mode: "insensitive" } }];
    if (categoryId) where.categoryId = Number(categoryId);
    if (typeof active !== "undefined") where.isActive = active === "true";
    const [items, total] = await Promise.all([
      prisma.product.findMany({ where, skip: Number(skip), take: Number(take), orderBy: { createdAt: "desc" } }),
      prisma.product.count({ where }),
    ]);
    return { success: true, data: { items, total } };
  } catch (err) {
    return { success: false, status: 500, message: err.message };
  }
}
