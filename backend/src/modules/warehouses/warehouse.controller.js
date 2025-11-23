import { createWarehouse, updateWarehouse, deleteWarehouse, listWarehouses, getWarehouse } from "./warehouse.service.js";

export async function createWarehouseController(req, res, next) {
  try { const result = await createWarehouse(req.body); if (!result.success) return res.status(result.status).json(result); res.json(result); } catch (e) { next(e); }
}
export async function updateWarehouseController(req, res, next) {
  try { const result = await updateWarehouse(req.params.id, req.body); if (!result.success) return res.status(result.status).json(result); res.json(result); } catch (e) { next(e); }
}
export async function deleteWarehouseController(req, res, next) {
  try { const result = await deleteWarehouse(req.params.id); if (!result.success) return res.status(result.status).json(result); res.json(result); } catch (e) { next(e); }
}
export async function listWarehousesController(req, res, next) {
  try { const result = await listWarehouses(); if (!result.success) return res.status(result.status).json(result); res.json(result); } catch (e) { next(e); }
}
export async function getWarehouseController(req, res, next) {
  try { const result = await getWarehouse(req.params.id); if (!result.success) return res.status(result.status).json(result); res.json(result); } catch (e) { next(e); }
}
