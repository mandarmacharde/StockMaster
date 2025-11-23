import api from "./apiClient.js";

export const createTransfer = (data) => api.post("/transfers/create", data);
export const validateTransfer = (id) => api.post(`/transfers/validate/${id}`);
export const listTransfers = () => api.get("/transfers");
export const getTransfer = (id) => api.get(`/transfers/${id}`);
