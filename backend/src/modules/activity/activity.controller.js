import { listActivity } from "./activity.service.js";

export async function listActivityController(req, res, next) { try { const r = await listActivity(); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
