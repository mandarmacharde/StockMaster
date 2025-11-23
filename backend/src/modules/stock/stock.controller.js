import { getStockByProduct, getStockByLocation, getStockByWarehouse, getLowStock } from "./stock.service.js";

export async function stockByProductController(req, res, next) { try { const r = await getStockByProduct(req.params.productId); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function stockByLocationController(req, res, next) { try { const r = await getStockByLocation(req.params.locationId); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function stockByWarehouseController(req, res, next) { try { const r = await getStockByWarehouse(req.params.warehouseId); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function lowStockController(req, res, next) { try { const r = await getLowStock(); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
