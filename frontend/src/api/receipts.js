import api from "./apiClient.js";

export const createReceipt = (data) => api.post("/receipts/create", data);
export const validateReceipt = (id) => api.post(`/receipts/validate/${id}`);
export const listReceipts = () => api.get("/receipts");
export const getReceipt = (id) => api.get(`/receipts/${id}`);
