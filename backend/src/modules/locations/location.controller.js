import { createLocation, updateLocation, deleteLocation, listLocations, getLocation } from "./location.service.js";

export async function createLocationController(req, res, next) { try { const r = await createLocation(req.body); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function updateLocationController(req, res, next) { try { const r = await updateLocation(req.params.id, req.body); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function deleteLocationController(req, res, next) { try { const r = await deleteLocation(req.params.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function listLocationsController(req, res, next) { try { const r = await listLocations(req.query); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
export async function getLocationController(req, res, next) { try { const r = await getLocation(req.params.id); if (!r.success) return res.status(r.status).json(r); res.json(r); } catch(e){ next(e);} }
