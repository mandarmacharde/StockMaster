import { createReceipt, getReceipt, listReceipts, validateReceipt } from "./receipt.service.js";

export async function createReceiptController(req, res, next) { try { const r = await createReceipt({ ...req.body, userId: req.user?.id }); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function getReceiptController(req, res, next) { try { const r = await getReceipt(req.params.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function listReceiptsController(req, res, next) { try { const r = await listReceipts(); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function validateReceiptController(req, res, next) { try { const r = await validateReceipt(req.params.id, req.user?.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
