import { createTransfer, validateTransfer, getTransfer, listTransfers } from "./transfer.service.js";

export async function createTransferController(req, res, next) { try { const r = await createTransfer({ ...req.body, userId: req.user?.id }); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function validateTransferController(req, res, next) { try { const r = await validateTransfer(req.params.id, req.user?.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function getTransferController(req, res, next) { try { const r = await getTransfer(req.params.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function listTransfersController(req, res, next) { try { const r = await listTransfers(); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
