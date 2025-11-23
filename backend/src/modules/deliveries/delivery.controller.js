import { createDelivery, validateDelivery, getDelivery, listDeliveries } from "./delivery.service.js";

export async function createDeliveryController(req, res, next) { try { const r = await createDelivery({ ...req.body, userId: req.user?.id }); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function validateDeliveryController(req, res, next) { try { const r = await validateDelivery(req.params.id, req.user?.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function getDeliveryController(req, res, next) { try { const r = await getDelivery(req.params.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function listDeliveriesController(req, res, next) { try { const r = await listDeliveries(); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
