import prisma from "../../config/prisma.js";

export async function createLocation(data) {
  try { const item = await prisma.location.create({ data }); return { success: true, data: item }; } catch (err) { return { success: false, status: 500, message: err.message }; }
}
export async function updateLocation(id, data) {
  try { const item = await prisma.location.update({ where: { id: Number(id) }, data }); return { success: true, data: item }; } catch (err) { return { success: false, status: 500, message: err.message }; }
}
export async function deleteLocation(id) {
  try { const item = await prisma.location.update({ where: { id: Number(id) }, data: { isDeleted: true } }); return { success: true, data: item }; } catch (err) { return { success: false, status: 500, message: err.message }; }
}
export async function listLocations({ warehouseId }) {
  try { const where = { isDeleted: false }; if (warehouseId) where.warehouseId = Number(warehouseId); const items = await prisma.location.findMany({ where, orderBy: { createdAt: "desc" } }); return { success: true, data: items }; } catch (err) { return { success: false, status: 500, message: err.message }; }
}
export async function getLocation(id) {
  try { const item = await prisma.location.findUnique({ where: { id: Number(id) } }); return { success: true, data: item }; } catch (err) { return { success: false, status: 500, message: err.message }; }
}
