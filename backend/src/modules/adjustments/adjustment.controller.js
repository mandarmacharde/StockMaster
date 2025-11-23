import { createAdjustment, getAdjustment, listAdjustments } from "./adjustment.service.js";

export async function createAdjustmentController(req, res, next) { try { const r = await createAdjustment({ ...req.body, userId: req.user?.id }); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function getAdjustmentController(req, res, next) { try { const r = await getAdjustment(req.params.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function listAdjustmentsController(req, res, next) { try { const r = await listAdjustments(); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
