import { exportProducts, exportStock, exportLedger } from "./export.service.js";

export async function exportProductsController(req, res, next) { try { const csv = await exportProducts(); res.header("Content-Type", "text/csv"); res.attachment("products.csv"); res.send(csv); } catch(e){ next(e);} }
export async function exportStockController(req, res, next) { try { const csv = await exportStock(); res.header("Content-Type", "text/csv"); res.attachment("stock.csv"); res.send(csv); } catch(e){ next(e);} }
export async function exportLedgerController(req, res, next) { try { const csv = await exportLedger(); res.header("Content-Type", "text/csv"); res.attachment("ledger.csv"); res.send(csv); } catch(e){ next(e);} }
