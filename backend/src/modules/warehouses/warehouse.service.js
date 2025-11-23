import prisma from "../../config/prisma.js";

export async function createWarehouse(data) {
  try {
    const warehouse = await prisma.warehouse.create({ data });
    return { success: true, data: warehouse };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function updateWarehouse(id, data) {
  try {
    const warehouse = await prisma.warehouse.update({ where: { id: Number(id) }, data });
    return { success: true, data: warehouse };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function deleteWarehouse(id) {
  try {
    const warehouse = await prisma.warehouse.update({ where: { id: Number(id) }, data: { isDeleted: true } });
    return { success: true, data: warehouse };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function listWarehouses() {
  try {
    const items = await prisma.warehouse.findMany({ where: { isDeleted: false }, orderBy: { createdAt: "desc" } });
    return { success: true, data: items };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}

export async function getWarehouse(id) {
  try {
    const warehouse = await prisma.warehouse.findUnique({ where: { id: Number(id) } });
    return { success: true, data: warehouse };
  } catch (err) { return { success: false, status: 500, message: err.message }; }
}
