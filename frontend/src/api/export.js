import api from "./apiClient.js";

export const exportProducts = () => api.get("/export/products", { responseType: "blob" });
export const exportStock = () => api.get("/export/stock", { responseType: "blob" });
export const exportLedger = () => api.get("/export/ledger", { responseType: "blob" });
